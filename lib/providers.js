/**
 * Weather and geocoding providers for DSH 气象局.
 *
 * City lookup: Open-Meteo geocoding (GeoNames data).
 * Forecast: MET Norway Locationforecast 2.0 compact.
 *
 * Both are public services without an API key. The plugin keeps requests small,
 * caches completed forecasts, and identifies itself to MET Norway as required.
 */

import { readFileSync } from 'node:fs'

import { aliasFor } from './aliases.js'

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const MET_URL = 'https://api.met.no/weatherapi/locationforecast/2.0/compact'
const USER_AGENT = 'DSH-Weather/1.0 (dsh-sidebar-plugin; +https://github.com/deepseek-ai/deepseek-harness)'
const GEO_TIMEOUT_MS = 15_000
const FORECAST_TIMEOUT_MS = 20_000

const CHINA_CITY_DATA = JSON.parse(
  readFileSync(new URL('./china-cities.json', import.meta.url), 'utf8'),
)

// A province name is not a city. Resolve it to the provincial capital rather
// than letting a same-named village elsewhere win. "吉林" still resolves to
// 吉林市 because a city of that name is in the local index.
const PROVINCE_CAPITALS = {
  北京: '北京',
  天津: '天津',
  上海: '上海',
  重庆: '重庆',
  河北: '石家庄',
  山西: '太原',
  辽宁: '沈阳',
  吉林: '长春',
  黑龙江: '哈尔滨',
  江苏: '南京',
  浙江: '杭州',
  安徽: '合肥',
  福建: '福州',
  江西: '南昌',
  山东: '济南',
  河南: '郑州',
  湖北: '武汉',
  湖南: '长沙',
  广东: '广州',
  广西: '南宁',
  海南: '海口',
  四川: '成都',
  贵州: '贵阳',
  云南: '昆明',
  西藏: '拉萨',
  陕西: '西安',
  甘肃: '兰州',
  青海: '西宁',
  宁夏: '银川',
  新疆: '乌鲁木齐',
  内蒙古: '呼和浩特',
  台湾: '台北',
  香港: '香港',
  澳门: '澳门',
}
const CHINA_PROVINCES = new Set(CHINA_CITY_DATA.cities.map((city) => city[2]))
const CHINA_PROVINCES_NORMALIZED = new Set([...CHINA_PROVINCES].map((name) => name.toLowerCase()))
const CHINA_CITY_INDEX = new Map()

for (const [name, fullName, province, latitude, longitude] of CHINA_CITY_DATA.cities) {
  const city = {
    id: `${Number(latitude).toFixed(4)},${Number(longitude).toFixed(4)}`,
    query: name,
    name,
    admin1: province,
    country: '中国',
    countryCode: 'CN',
    latitude: Number(latitude),
    longitude: Number(longitude),
    timezone: 'Asia/Shanghai',
    population: 0,
    source: 'local-cn',
  }
  for (const key of [name, fullName]) {
    // "海南" is both a province and a prefecture in Qinghai; keep the full
    // prefecture name searchable but do not steal the common province name.
    if (key === name && CHINA_PROVINCES.has(name) && name !== province) continue
    if (!CHINA_CITY_INDEX.has(key)) CHINA_CITY_INDEX.set(key, city)
  }
}

export class WeatherError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'WeatherError'
    this.code = code
    this.status = status
  }
}

const dateFormatterCache = new Map()
const hourFormatterCache = new Map()

function dateFormatter(timezone) {
  let formatter = dateFormatterCache.get(timezone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    dateFormatterCache.set(timezone, formatter)
  }
  return formatter
}

function hourFormatter(timezone) {
  let formatter = hourFormatterCache.get(timezone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      hour12: false,
      hourCycle: 'h23',
    })
    hourFormatterCache.set(timezone, formatter)
  }
  return formatter
}

function partsOf(formatter, value) {
  const out = {}
  for (const part of formatter.formatToParts(value)) {
    if (part.type !== 'literal') out[part.type] = part.value
  }
  return out
}

export function safeTimezone(value) {
  const timezone = typeof value === 'string' && value.trim() ? value.trim() : 'UTC'
  try {
    new Intl.DateTimeFormat('en-GB', { timeZone: timezone }).format(new Date())
    return timezone
  } catch {
    return 'UTC'
  }
}

export function localDateOf(value, timezone) {
  const parts = partsOf(dateFormatter(timezone), value instanceof Date ? value : new Date(value))
  return `${parts.year}-${parts.month}-${parts.day}`
}

export function localHourOf(value, timezone) {
  const parts = partsOf(hourFormatter(timezone), value instanceof Date ? value : new Date(value))
  const hour = Number(parts.hour)
  return Number.isFinite(hour) ? (hour === 24 ? 0 : hour) : 0
}

export function localToday(timezone, now = new Date()) {
  return localDateOf(now, safeTimezone(timezone))
}

export function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function addDays(date, days) {
  const [year, month, day] = date.split('-').map(Number)
  const next = new Date(Date.UTC(year, month - 1, day + days))
  return next.toISOString().slice(0, 10)
}

export function dateRangeFor(timezone, now = new Date()) {
  const today = localToday(timezone, now)
  return { min: today, max: addDays(today, 7) }
}

function normalize(value) {
  return String(value || '').trim().toLowerCase().replace(/\s+/g, ' ')
}

function normalizeProvinceName(value) {
  return String(value || '')
    .trim()
    .replace(/(?:壮族|回族|维吾尔)?自治区$/, '')
    .replace(/省$/, '')
    .replace(/市$/, '')
}

function isChinaHint(hint) {
  return !hint || hint === '中国' || hint === 'china' || hint === 'cn'
}

function findChinaCity(input) {
  const query = String(input || '').trim()
  if (!query || !/[\u3400-\u9FFF]/.test(query)) return null
  for (const key of [query, query.replace(/市$/, '')]) {
    const city = CHINA_CITY_INDEX.get(key)
    if (city) return city
  }
  return null
}

function lookupChinaCity(input, countryHint, now) {
  const city = findChinaCity(input)
  if (!city) return null
  const hint = normalize(countryHint)
  const hintProvince = normalizeProvinceName(hint)
  if (!isChinaHint(hint) && !CHINA_PROVINCES_NORMALIZED.has(hintProvince)) return null
  if (!isChinaHint(hint) && normalize(city.admin1) !== hintProvince) return null
  return {
    ...city,
    query: city.name,
    addedAt: (now || new Date()).toISOString(),
  }
}

function lookupProvinceCapital(input, countryHint, now) {
  const province = normalizeProvinceName(input)
  const capital = PROVINCE_CAPITALS[province]
  if (!capital) return null
  const hint = normalize(countryHint)
  if (!isChinaHint(hint) && normalizeProvinceName(hint) !== province) return null
  return lookupChinaCity(capital, province, now)
}

export function splitCountryHint(input) {
  const match = String(input || '').match(/^(.+?)\s*[|｜]\s*(.+)$/)
  if (!match) return { city: String(input || '').trim(), country: '' }
  return { city: match[1].trim(), country: match[2].trim() }
}

async function fetchJson(url, { timeoutMs, label, signal } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs || FORECAST_TIMEOUT_MS)
  const onAbort = () => controller.abort()
  if (signal) {
    if (signal.aborted) controller.abort()
    else signal.addEventListener('abort', onAbort, { once: true })
  }
  try {
    const response = await fetch(url, {
      headers: {
        accept: 'application/json',
        'user-agent': USER_AGENT,
      },
      signal: controller.signal,
    })
    if (response.status === 429) {
      throw new WeatherError('RATE_LIMITED', `${label}请求过于频繁，请稍后再试。`, 503)
    }
    if (!response.ok) {
      throw new WeatherError('UPSTREAM', `${label}暂时不可用（HTTP ${response.status}）。`, 502)
    }
    return await response.json()
  } catch (error) {
    if (error instanceof WeatherError) throw error
    if (controller.signal.aborted) {
      throw new WeatherError('TIMEOUT', `${label}请求超时，请检查网络后重试。`, 504)
    }
    throw new WeatherError('NETWORK', `${label}连接失败，请检查网络后重试。`, 502)
  } finally {
    clearTimeout(timer)
    if (signal) signal.removeEventListener('abort', onAbort)
  }
}

/**
 * Resolve one city name. The returned identity is based on rounded coordinates,
 * so the same place added through different spellings is deduplicated.
 */
export async function geocodeCity(input, { now, signal } = {}) {
  const raw = String(input || '').trim()
  if (!raw) throw new WeatherError('INVALID_CITY', '城市名不能为空。')
  if (raw.length > 80) throw new WeatherError('INVALID_CITY', '城市名过长，请控制在 80 个字符以内。')

  const { city, country } = splitCountryHint(raw)
  if (!city) throw new WeatherError('INVALID_CITY', '城市名不能为空。')

  const hint = normalize(country)
  const hintProvince = normalizeProvinceName(country)
  const knownChina = findChinaCity(city)
  if (
    knownChina
    && !isChinaHint(hint)
    && CHINA_PROVINCES_NORMALIZED.has(hintProvince)
    && normalize(knownChina.admin1) !== hintProvince
  ) {
    throw new WeatherError(
      'NOT_FOUND',
      `“${knownChina.name}”位于${knownChina.admin1}，不在${hintProvince}。请检查省份提示，或去掉“|${country}”。`,
      404,
    )
  }

  const localChina = lookupChinaCity(city, country, now)
  if (localChina) return localChina

  const province = normalizeProvinceName(city)
  if (
    PROVINCE_CAPITALS[province]
    && !isChinaHint(hint)
    && hintProvince !== province
  ) {
    throw new WeatherError(
      'NOT_FOUND',
      `“${province}”是省级行政区，不属于${hintProvince}。若指同名城市，请输入更完整的名称。`,
      404,
    )
  }
  const capital = lookupProvinceCapital(city, country, now)
  if (capital) return capital

  const alias = aliasFor(city)
  const searchName = alias || city
  // English country hints need the English catalog to match "Canada"/"US"
  // instead of the localized country name. For Chinese queries the simplified
  // catalog usually carries the major city (for example 大连 and 洛阳), while
  // the generic zh catalog often lists same-named villages first.
  const chineseQuery = /[\u3400-\u9FFF]/.test(city)
  const languages = country && /^[\x20-\x7E]+$/.test(country)
    ? ['en', 'zh']
    : chineseQuery && !alias
      ? ['zh-CN', 'zh']
      : ['zh', 'zh-CN']
  const attempts = await Promise.all(
    languages.map(async (language) => {
      const params = new URLSearchParams({
        name: searchName,
        count: '8',
        language,
        format: 'json',
      })
      try {
        return await fetchJson(`${GEO_URL}?${params.toString()}`, {
          timeoutMs: GEO_TIMEOUT_MS,
          label: '城市检索服务',
          signal,
        })
      } catch (error) {
        return { error }
      }
    }),
  )

  // Open-Meteo returns its results in relevance order. Preserve that order and
  // only merge duplicate places across the two language catalogs; re-ranking by
  // population alone would turn 罗马 into Rome, Georgia.
  const merged = []
  const seen = new Set()
  let firstError = null
  for (const payload of attempts) {
    if (payload?.error) {
      firstError ||= payload.error
      continue
    }
    for (const place of Array.isArray(payload?.results) ? payload.results : []) {
      const latitude = Number(place.latitude)
      const longitude = Number(place.longitude)
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue
      const key = `${latitude.toFixed(3)},${longitude.toFixed(3)}`
      if (seen.has(key)) continue
      seen.add(key)
      merged.push(place)
    }
  }

  let places = merged
  if (!places.length) {
    if (firstError) throw firstError
    throw new WeatherError(
      'NOT_FOUND',
      `没有找到“${city}”，请尝试更完整的城市名或英文名（如“北京”“New York”）。`,
      404,
    )
  }

  if (country) {
    const hint = normalize(country)
    const filtered = places.filter((place) =>
      [place.country, place.country_code, place.admin1, place.admin2]
        .map(normalize)
        .some((field) => field && (field.includes(hint) || hint.includes(field))),
    )
    if (filtered.length) places = filtered
  }

  places = places.filter(
    (place) => Number.isFinite(Number(place.latitude)) && Number.isFinite(Number(place.longitude)),
  )

  const place = places.find((candidate) => /^PPL/.test(String(candidate.feature_code || ''))) || places[0]
  if (!place) {
    throw new WeatherError('NOT_FOUND', `没有找到“${city}”，请尝试更完整的城市名。`, 404)
  }

  const latitude = Number(place.latitude)
  const longitude = Number(place.longitude)
  const timezone = safeTimezone(place.timezone)

  return {
    id: `${latitude.toFixed(4)},${longitude.toFixed(4)}`,
    query: city,
    name: place.name || city,
    admin1: place.admin1 || '',
    country: place.country || '',
    countryCode: place.country_code || '',
    latitude: Number(latitude.toFixed(4)),
    longitude: Number(longitude.toFixed(4)),
    timezone,
    population: Number(place.population) || 0,
    addedAt: (now || new Date()).toISOString(),
  }
}

const SEVERITY = {
  thunder: 100,
  'heavy-rain': 90,
  snow: 80,
  sleet: 70,
  rain: 60,
  shower: 50,
  fog: 40,
  cloudy: 30,
  'partly-cloudy': 20,
  fair: 10,
  clear: 0,
  unknown: -1,
}

const LABELS = {
  clear: { zh: '晴', en: 'Clear' },
  fair: { zh: '晴间多云', en: 'Fair' },
  'partly-cloudy': { zh: '多云', en: 'Partly cloudy' },
  cloudy: { zh: '阴', en: 'Cloudy' },
  fog: { zh: '雾', en: 'Fog' },
  rain: { zh: '雨', en: 'Rain' },
  'heavy-rain': { zh: '大雨', en: 'Heavy rain' },
  shower: { zh: '阵雨', en: 'Showers' },
  sleet: { zh: '雨夹雪', en: 'Sleet' },
  snow: { zh: '雪', en: 'Snow' },
  thunder: { zh: '雷雨', en: 'Thunderstorms' },
  unknown: { zh: '天气未知', en: 'Unknown' },
}

export function conditionFromSymbol(symbol) {
  const code = String(symbol || '').toLowerCase().replace(/_(day|night|polartwilight)$/, '')
  if (!code) return 'unknown'
  if (code.includes('thunder')) return 'thunder'
  if (code.includes('snow')) return 'snow'
  if (code.includes('sleet')) return 'sleet'
  if (code.includes('heavyrain')) return 'heavy-rain'
  if (code.includes('rain')) return code.includes('shower') ? 'shower' : 'rain'
  if (code.includes('fog')) return 'fog'
  if (code.includes('partlycloudy')) return 'partly-cloudy'
  if (code.includes('cloudy')) return 'cloudy'
  if (code.includes('fair')) return 'fair'
  if (code.includes('clearsky') || code.includes('clear')) return 'clear'
  return 'unknown'
}

export function conditionLabel(condition, language = 'zh') {
  return LABELS[condition]?.[language] || LABELS[condition]?.en || LABELS.unknown.en
}

function symbolOf(entry) {
  return entry?.data?.next_1_hours?.summary?.symbol_code
    || entry?.data?.next_6_hours?.summary?.symbol_code
    || entry?.data?.next_12_hours?.summary?.symbol_code
    || ''
}

function representative(entries) {
  const candidates = entries
    .map((entry) => {
      const symbol = symbolOf(entry)
      return { symbol, condition: conditionFromSymbol(symbol), hour: localHourOf(entry.time, entry.timezone) }
    })
    .filter((item) => item.condition !== 'unknown')

  if (!candidates.length) return { condition: 'unknown', symbol: '' }

  const severe = candidates
    .filter((item) => SEVERITY[item.condition] >= SEVERITY.rain)
    .sort((a, b) => SEVERITY[b.condition] - SEVERITY[a.condition])[0]
  if (severe) return severe

  const midday = candidates.filter((item) => item.hour >= 11 && item.hour <= 15)
  const pool = midday.length ? midday : candidates
  const counts = new Map()
  for (const item of pool) counts.set(item.condition, (counts.get(item.condition) || 0) + 1)
  const winner = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || pool[0].condition
  return pool.find((item) => item.condition === winner) || pool[0]
}

function round1(value) {
  return Math.round(value * 10) / 10
}

function average(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0
}

/**
 * Fetch one calendar day of weather for a resolved city.
 */
export async function fetchDailyForecast(city, date, { now, signal, range: suppliedRange } = {}) {
  if (!isValidDate(date)) {
    throw new WeatherError('DATE_INVALID', '日期格式应为 YYYY-MM-DD。')
  }
  const timezone = safeTimezone(city.timezone)
  const range = suppliedRange || dateRangeFor(timezone, now)
  if (date < range.min || date > range.max) {
    throw new WeatherError(
      'DATE_OUT_OF_RANGE',
      `日期超出范围：可查询 ${range.min} 至 ${range.max}（今天起 7 天内）。`,
    )
  }

  const params = new URLSearchParams({
    lat: String(city.latitude),
    lon: String(city.longitude),
  })
  const payload = await fetchJson(`${MET_URL}?${params.toString()}`, {
    timeoutMs: FORECAST_TIMEOUT_MS,
    label: 'MET Norway 天气服务',
    signal,
  })

  const all = Array.isArray(payload?.properties?.timeseries) ? payload.properties.timeseries : []
  if (!all.length) {
    throw new WeatherError('NO_DATA', '天气服务没有返回逐小时数据，请稍后重试。', 502)
  }

  const entries = []
  for (const entry of all) {
    if (!entry?.time || !entry?.data) continue
    const when = new Date(entry.time)
    if (Number.isNaN(when.getTime())) continue
    if (localDateOf(when, timezone) !== date) continue
    entries.push({ ...entry, when, timezone })
  }

  if (!entries.length) {
    throw new WeatherError(
      'NO_DATA',
      `${city.name || city.query} 的 ${date} 暂无逐小时预报（MET Norway 约覆盖未来 9 天）。`,
      404,
    )
  }

  const temperatures = []
  const humidities = []
  const winds = []
  const clouds = []
  let precipitation = 0.0
  for (const entry of entries) {
    const details = entry.data.instant?.details || {}
    const temp = Number(details.air_temperature)
    if (Number.isFinite(temp)) temperatures.push(temp)
    const humidity = Number(details.relative_humidity)
    if (Number.isFinite(humidity)) humidities.push(humidity)
    const wind = Number(details.wind_speed)
    if (Number.isFinite(wind)) winds.push(wind)
    const cloud = Number(details.cloud_area_fraction)
    if (Number.isFinite(cloud)) clouds.push(cloud)

    const hourAmount = Number(entry.data.next_1_hours?.details?.precipitation_amount)
    if (Number.isFinite(hourAmount)) {
      precipitation += hourAmount
      continue
    }
    const sixHourAmount = Number(entry.data.next_6_hours?.details?.precipitation_amount)
    if (Number.isFinite(sixHourAmount)) precipitation += sixHourAmount / 6
  }

  const current = representative(entries)
  const today = localToday(timezone, now)
  const firstHour = localHourOf(entries[0].time, timezone)
  const lastHour = localHourOf(entries[entries.length - 1].time, timezone)
  const high = temperatures.length ? round1(Math.max(...temperatures)) : null
  const low = temperatures.length ? round1(Math.min(...temperatures)) : null

  return {
    date,
    timezone,
    condition: current.condition,
    symbol: current.symbol,
    temperatureMax: high,
    temperatureMin: low,
    precipitationMm: round1(precipitation),
    windKmh: winds.length ? Math.round(Math.max(...winds) * 3.6) : null,
    humidity: humidities.length ? Math.round(average(humidities)) : null,
    cloudCover: clouds.length ? Math.round(average(clouds)) : null,
    hours: entries.length,
    partial: date === today && firstHour > 1,
    coveredFrom: `${String(firstHour).padStart(2, '0')}:00`,
    coveredTo: `${String(lastHour).padStart(2, '0')}:00`,
    fetchedAt: (now || new Date()).toISOString(),
    attribution: {
      weather: 'MET Norway (CC BY 4.0)',
      geocoding: 'DSH China city index (city-geo, Mulan PSL v2) / Open-Meteo / GeoNames',
    },
  }
}
