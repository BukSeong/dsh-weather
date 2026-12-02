import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { geocodeCity } from '../lib/providers.js'
import { WeatherService } from '../lib/service.js'
import { createWeatherTools } from '../lib/tools.js'

const dataDir = await mkdtemp(join(tmpdir(), 'dsh-weather-test-'))
const fixedNow = () => new Date('2026-12-02T02:00:00.000Z')
const service = new WeatherService({ dataDir, now: fixedNow })

try {
  const initial = await service.state()
  console.log('initial state:', initial.today, initial.range, initial.cities.length)

  const added = await service.addCities(['北京', 'New York', '伦敦', '北京'])
  console.log('added:', added.added.map((city) => `${city.label} ${city.id} ${city.timezone}`))
  console.log('existing:', added.existing.map((item) => item.input))
  console.log('failed:', added.failed)

  const duplicate = await service.addCities('北京')
  console.log('duplicate again:', duplicate.existing.length)

  for (const [city, province] of [['青岛', '山东'], ['大连', '辽宁'], ['义乌', '浙江'], ['洛阳', '河南']]) {
    const resolved = await geocodeCity(city)
    console.log('local city:', city, '=>', resolved.admin1)
    if (resolved.admin1 !== province) {
      throw new Error(`China city regression: ${city} resolved to ${resolved.admin1}, expected ${province}`)
    }
  }
  try {
    await geocodeCity('青岛|辽宁')
    throw new Error('China province mismatch was accepted')
  } catch (error) {
    if (error.code !== 'NOT_FOUND') throw error
    console.log('province mismatch rejected:', error.code)
  }

  const forecast = await service.forecast({ date: '2026-12-03' })
  for (const item of forecast.results) {
    console.log('forecast:', item.city?.label, item.ok ? `${item.weather.condition} ${item.weather.temperatureMin}~${item.weather.temperatureMax} ${item.weather.precipitationMm}mm` : item.error)
  }

  const lastDay = await service.forecast({ cities: ['北京', 'New York'], date: '2026-12-09' })
  console.log(
    'last day:',
    lastDay.results.map((item) => `${item.city?.label}:${item.ok ? item.weather?.condition : item.errorCode}`).join(', '),
  )

  try {
    await service.forecast({ cities: ['北京'], date: '2026-12-10' })
    console.log('out of range: expected an error but none was thrown')
  } catch (error) {
    console.log('out of range:', error.code)
  }

  const negativeOffset = await service.setUtcOffset(-720)
  console.log('UTC-12 state:', negativeOffset.utcOffsetLabel, negativeOffset.today, negativeOffset.range)
  if (negativeOffset.today !== '2026-12-01') {
    throw new Error(`UTC-12 date regression: ${negativeOffset.today}`)
  }

  const nepalOffset = await service.setUtcOffset(345)
  console.log('UTC+5:45 state:', nepalOffset.utcOffsetLabel, nepalOffset.today, nepalOffset.range)
  if (nepalOffset.utcOffsetMinutes !== 345 || nepalOffset.utcOffsetLabel !== 'UTC+5:45') {
    throw new Error('UTC+5:45 special offset regression')
  }

  try {
    await service.setUtcOffset(7)
    throw new Error('invalid UTC offset was accepted')
  } catch (error) {
    if (error.code !== 'INVALID_OFFSET') throw error
    console.log('invalid offset rejected:', error.code)
  }
  await service.setUtcOffset(0)

  const tool = createWeatherTools(service)[0]
  const toolResult = await tool.execute({ cities: ['Tokyo'], date: '2026-12-03' })
  console.log('tool ok:', toolResult.ok)
  console.log(toolResult.summary.slice(0, 700))

  const stored = JSON.parse(await readFile(join(dataDir, 'cities.json'), 'utf8'))
  console.log('stored cities:', stored.cities.map((city) => city.name))

  const removed = await service.removeCity(added.added[0].id)
  console.log('removed:', removed.removed.label, 'left:', removed.cities.length)

  const cleared = await service.clearCities()
  console.log('cleared:', cleared.cleared)
} finally {
  await rm(dataDir, { recursive: true, force: true })
}
