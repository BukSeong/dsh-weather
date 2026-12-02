import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

import {
  fetchDailyForecast,
  geocodeCity,
  isValidDate,
  safeTimezone,
  splitCountryHint,
  WeatherError,
} from './providers.js'
import {
  dateRangeAtOffset,
  formatUtcOffset,
  hostUtcOffsetMinutes,
  isValidUtcOffsetMinutes,
  localDateAtOffset,
} from './timezones.js'

const MAX_CITIES = 20
const MAX_QUERY_CITIES = 20
const MAX_ADD_BATCH = 20
const CACHE_TTL_MS = 10 * 60 * 1000
const CACHE_MAX_ENTRIES = 200

function splitCityInputs(raw) {
  const items = Array.isArray(raw) ? raw : [raw]
  const out = []
  for (const item of items) {
    if (item === undefined || item === null) continue
    for (const piece of String(item).split(/\r?\n|[,，、;；]/)) {
      const value = piece
        .replace(/^\s*(?:[-*•]|\d+[.)、])\s*/, '')
        .trim()
      if (value) out.push(value)
    }
  }
  const seen = new Set()
  return out.filter((value) => {
    const key = value.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function samePlace(a, b) {
  if (!a || !b) return false
  if (a.id && b.id && a.id === b.id) return true
  return Math.abs(Number(a.latitude) - Number(b.latitude)) < 0.02
    && Math.abs(Number(a.longitude) - Number(b.longitude)) < 0.02
}

function publicCity(city) {
  return {
    id: city.id,
    label: city.query || city.name,
    query: city.query || city.name,
    name: city.name,
    admin1: city.admin1 || '',
    country: city.country || '',
    countryCode: city.countryCode || '',
    latitude: city.latitude,
    longitude: city.longitude,
    timezone: city.timezone,
    addedAt: city.addedAt,
  }
}

function publicList(cities) {
  return cities.map(publicCity)
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length)
  let cursor = 0
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = cursor
      cursor += 1
      if (index >= items.length) return
      results[index] = await worker(items[index], index)
    }
  })
  await Promise.all(runners)
  return results
}

function sanitizeStoredCity(value) {
  if (!value || typeof value !== 'object') return null
  const latitude = Number(value.latitude)
  const longitude = Number(value.longitude)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null
  const name = String(value.name || value.query || '').trim()
  if (!name) return null
  return {
    id: String(value.id || `${latitude.toFixed(4)},${longitude.toFixed(4)}`),
    query: String(value.query || name).trim(),
    name,
    admin1: String(value.admin1 || ''),
    country: String(value.country || ''),
    countryCode: String(value.countryCode || ''),
    latitude,
    longitude,
    timezone: safeTimezone(value.timezone),
    addedAt: typeof value.addedAt === 'string' ? value.addedAt : new Date().toISOString(),
  }
}

/**
 * One host-side owner for saved cities, geocoding, forecasts, and caching. Both
 * the sidebar HTTP API and the agent tools call these same methods.
 */
export class WeatherService {
  constructor({ dataDir, now = () => new Date(), cacheTtlMs = CACHE_TTL_MS } = {}) {
    if (!dataDir) throw new Error('WeatherService requires a dataDir')
    this.dataDir = dataDir
    this.file = join(dataDir, 'cities.json')
    this.now = now
    this.cacheTtlMs = cacheTtlMs
    this.cities = []
    this.settings = { utcOffsetMinutes: null }
    this.loaded = false
    this.loading = null
    this.lock = Promise.resolve()
    this.cache = new Map()
  }

  async #ensureLoaded() {
    if (this.loaded) return
    if (!this.loading) {
      this.loading = this.#load().finally(() => {
        this.loading = null
      })
    }
    await this.loading
  }

  async #load() {
    try {
      const text = await readFile(this.file, 'utf8')
      const parsed = JSON.parse(text)
      const list = Array.isArray(parsed?.cities) ? parsed.cities : []
      this.cities = list.map(sanitizeStoredCity).filter(Boolean).slice(0, MAX_CITIES)
      const offset = parsed?.settings?.utcOffsetMinutes
      this.settings = {
        utcOffsetMinutes: isValidUtcOffsetMinutes(offset) ? offset : null,
      }
    } catch (error) {
      if (error?.code !== 'ENOENT') {
        const backup = `${this.file}.broken-${Date.now()}`
        try {
          await rename(this.file, backup)
        } catch {
          // A read-only or already-removed file leaves the plugin with an empty list.
        }
      }
      this.cities = []
    }
    this.loaded = true
  }

  #withLock(task) {
    const run = this.lock.then(task, task)
    this.lock = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }

  async #persist() {
    await mkdir(dirname(this.file), { recursive: true })
    const temp = `${this.file}.${process.pid}.${Date.now()}.tmp`
    const body = JSON.stringify(
      {
        version: 1,
        savedAt: new Date().toISOString(),
        settings: this.settings,
        cities: this.cities,
      },
      null,
      2,
    )
    await writeFile(temp, body, 'utf8')
    await rename(temp, this.file)
  }

  #currentUtcOffset(now) {
    return isValidUtcOffsetMinutes(this.settings.utcOffsetMinutes)
      ? this.settings.utcOffsetMinutes
      : hostUtcOffsetMinutes(now)
  }

  async state() {
    await this.#ensureLoaded()
    const timezone = safeTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone)
    const now = this.now()
    const utcOffsetMinutes = this.#currentUtcOffset(now)
    const range = dateRangeAtOffset(utcOffsetMinutes, now)
    return {
      ok: true,
      cities: publicList(this.cities),
      today: range.min,
      range,
      utcOffsetMinutes,
      selectedUtcOffsetMinutes: this.settings.utcOffsetMinutes,
      utcOffsetLabel: formatUtcOffset(utcOffsetMinutes),
      hostUtcOffsetMinutes: hostUtcOffsetMinutes(now),
      hostTimezone: timezone,
      limits: { maxCities: MAX_CITIES, maxQueryCities: MAX_QUERY_CITIES },
      source: {
        weather: 'MET Norway Locationforecast 2.0',
        geocoding: 'DSH China city index / Open-Meteo / GeoNames',
        chinaCities: 'city-geo (Mulan PSL v2)',
        weatherLicense: 'CC BY 4.0',
        cacheMinutes: Math.round(this.cacheTtlMs / 60000),
      },
    }
  }

  async setUtcOffset(offsetMinutes) {
    const value = Number(offsetMinutes)
    if (!isValidUtcOffsetMinutes(value)) {
      throw new WeatherError(
        'INVALID_OFFSET',
        '时区必须是 UTC-12:00 至 UTC+14:00 之间、以 15 分钟为步长的偏移量。',
      )
    }
    return this.#withLock(async () => {
      await this.#ensureLoaded()
      this.settings.utcOffsetMinutes = value
      await this.#persist()
      return this.state()
    })
  }

  async listCities() {
    await this.#ensureLoaded()
    return publicList(this.cities)
  }

  async addCities(raw, { signal } = {}) {
    const inputs = splitCityInputs(raw)
    if (!inputs.length) throw new WeatherError('NO_CITIES', '请输入至少一个城市。')
    if (inputs.length > MAX_ADD_BATCH) {
      throw new WeatherError('LIMIT', `一次最多添加 ${MAX_ADD_BATCH} 个城市。`, 400)
    }

    const resolved = await mapLimit(inputs, 4, async (input) => {
      try {
        return { input, city: await geocodeCity(input, { now: this.now(), signal }) }
      } catch (error) {
        return {
          input,
          error: {
            input,
            code: error?.code || 'ERROR',
            error: error?.message || String(error),
          },
        }
      }
    })

    return this.#withLock(async () => {
      await this.#ensureLoaded()
      const added = []
      const existing = []
      const failed = []

      for (const item of resolved) {
        if (item.error) {
          failed.push(item.error)
          continue
        }
        const duplicate = this.cities.find((city) => samePlace(city, item.city))
        if (duplicate) {
          existing.push({ input: item.input, city: publicCity(duplicate) })
          continue
        }
        if (this.cities.length >= MAX_CITIES) {
          failed.push({
            input: item.input,
            code: 'LIMIT',
            error: `最多保存 ${MAX_CITIES} 个城市，请先移除一些城市。`,
          })
          continue
        }
        this.cities.push(item.city)
        added.push(publicCity(item.city))
      }

      if (added.length) await this.#persist()
      return {
        ok: added.length + existing.length > 0,
        added,
        existing,
        failed,
        cities: publicList(this.cities),
      }
    })
  }

  async removeCity(identifier) {
    const raw = String(identifier || '').trim()
    const wanted = raw.toLowerCase()
    const withoutHint = splitCountryHint(raw).city.trim().toLowerCase()
    if (!wanted) throw new WeatherError('INVALID_CITY', '请提供要移除的城市。')
    return this.#withLock(async () => {
      await this.#ensureLoaded()
      const index = this.cities.findIndex((city) => {
        const query = String(city.query || '').toLowerCase()
        const name = String(city.name || '').toLowerCase()
        return city.id.toLowerCase() === wanted
          || query === wanted
          || name === wanted
          || (withoutHint && query === withoutHint)
          || (withoutHint && name === withoutHint)
      })
      if (index < 0) throw new WeatherError('NOT_FOUND', '没有找到这个已保存城市。', 404)
      const [removed] = this.cities.splice(index, 1)
      await this.#persist()
      return { ok: true, removed: publicCity(removed), cities: publicList(this.cities) }
    })
  }

  async clearCities() {
    return this.#withLock(async () => {
      await this.#ensureLoaded()
      const cleared = this.cities.length
      this.cities = []
      await this.#persist()
      return { ok: true, cleared, cities: [] }
    })
  }

  #cacheGet(key) {
    const entry = this.cache.get(key)
    if (!entry) return null
    if (entry.expires <= Date.now()) {
      this.cache.delete(key)
      return null
    }
    return entry.value
  }

  #cacheSet(key, value) {
    if (this.cache.size >= CACHE_MAX_ENTRIES) {
      const oldest = this.cache.keys().next().value
      if (oldest !== undefined) this.cache.delete(oldest)
    }
    this.cache.set(key, { value, expires: Date.now() + this.cacheTtlMs })
  }

  async #resolveForecastCity(input, saved) {
    const wanted = String(input || '').trim().toLowerCase()
    const match = saved.find((city) =>
      city.id.toLowerCase() === wanted
      || String(city.query || '').toLowerCase() === wanted
      || String(city.name || '').toLowerCase() === wanted,
    )
    if (match) return { city: match }
    try {
      return { city: await geocodeCity(input, { now: this.now() }) }
    } catch (error) {
      return {
        error: {
          code: error?.code || 'ERROR',
          error: error?.message || String(error),
        },
      }
    }
  }

  /**
   * Query one date across saved cities, or across an explicit city list for
   * automation. Partial failures are returned per city instead of failing the row.
   */
  async forecast({ date, cities, refresh = false, signal } = {}) {
    await this.#ensureLoaded()
    if (date !== undefined && date !== null && date !== '' && !isValidDate(date)) {
      throw new WeatherError('DATE_INVALID', '日期格式应为 YYYY-MM-DD。')
    }

    const explicit = cities === undefined || cities === null || cities === ''
      ? []
      : splitCityInputs(cities)
    if (explicit.length > MAX_QUERY_CITIES) {
      throw new WeatherError('LIMIT', `一次最多查询 ${MAX_QUERY_CITIES} 个城市。`, 400)
    }

    const saved = this.cities
    let targets
    if (explicit.length) {
      targets = await mapLimit(explicit, 4, async (input) => {
        const resolved = await this.#resolveForecastCity(input, saved)
        return { input, ...resolved }
      })
    } else {
      if (!saved.length) {
        throw new WeatherError('NO_CITIES', '还没有保存城市。请传入 cities，或先在侧边栏添加城市。', 404)
      }
      targets = saved.map((city) => ({ input: city.query, city }))
    }

    const current = this.now()
    const utcOffsetMinutes = this.#currentUtcOffset(current)
    const range = dateRangeAtOffset(utcOffsetMinutes, current)
    if (date && (date < range.min || date > range.max)) {
      throw new WeatherError(
        'DATE_OUT_OF_RANGE',
        `日期超出范围：可查询 ${range.min} 至 ${range.max}（今天起 7 天内）。`,
      )
    }
    // A batch may span timezones. The chosen calendar date is shared, and its
    // allowed range is anchored to the user's selected UTC offset so one date
    // never fails only because a city is still on the previous local day.
    const targetDate = date || range.min

    const results = await mapLimit(targets, 4, async (target) => {
      if (target.error) {
        return {
          ok: false,
          input: target.input,
          city: null,
          date: targetDate,
          errorCode: target.error.code,
          error: target.error.error,
        }
      }
      const city = target.city
      const cacheKey = `${city.id}|${targetDate}`
      if (!refresh) {
        const cached = this.#cacheGet(cacheKey)
        if (cached) {
          return { ok: true, city: publicCity(city), date: targetDate, weather: cached, cached: true }
        }
      }
      try {
        const weather = await fetchDailyForecast(city, targetDate, { now: current, signal, range })
        this.#cacheSet(cacheKey, weather)
        return { ok: true, city: publicCity(city), date: targetDate, weather, cached: false }
      } catch (error) {
        return {
          ok: false,
          city: publicCity(city),
          date: targetDate,
          errorCode: error?.code || 'ERROR',
          error: error?.message || String(error),
        }
      }
    })

    return {
      ok: results.some((item) => item.ok),
      date: date || null,
      utcOffsetMinutes,
      utcOffsetLabel: formatUtcOffset(utcOffsetMinutes),
      queriedAt: new Date().toISOString(),
      results,
    }
  }
}

export const limits = { MAX_CITIES, MAX_QUERY_CITIES, MAX_ADD_BATCH }
