import { conditionLabel } from './providers.js'

const attribution = '数据：MET Norway（CC BY 4.0）· 地理编码：本地中国城市库 / Open-Meteo / GeoNames'

function text(value) {
  return [{ type: 'text', text: value }]
}

function result(ok, summary, data = '') {
  return { ok, summary, data }
}

function degree(value) {
  return value === null || value === undefined ? '?' : String(Math.round(Number(value)))
}

function cityLabel(city) {
  if (!city) return ''
  const parts = [city.label]
  if (city.admin1 && city.admin1 !== city.label) parts.push(city.admin1)
  if (city.country) parts.push(city.country)
  return parts.filter(Boolean).join(' · ')
}

function weatherLine(item) {
  if (!item.ok) {
    return `- ${item.city?.label || item.input || '城市'}：查询失败 — ${item.error}`
  }
  const weather = item.weather
  const bits = [
    `${degree(weather.temperatureMin)}~${degree(weather.temperatureMax)}°C`,
    conditionLabel(weather.condition, 'zh'),
    `降水 ${weather.precipitationMm ?? 0} mm`,
    weather.windKmh === null ? null : `最大风速 ${weather.windKmh} km/h`,
    weather.humidity === null ? null : `湿度 ${weather.humidity}%`,
  ].filter(Boolean)
  const partial = weather.partial ? '（今日为剩余时段预报）' : ''
  return `- ${item.city?.label || item.input} ${item.date}：${bits.join('，')}${partial}`
}

function compactForecast(item) {
  if (!item.ok) {
    return {
      ok: false,
      input: item.input || null,
      city: item.city,
      date: item.date,
      errorCode: item.errorCode,
      error: item.error,
    }
  }
  const weather = item.weather
  return {
    ok: true,
    city: item.city,
    date: item.date,
    cached: Boolean(item.cached),
    condition: weather.condition,
    conditionText: conditionLabel(weather.condition, 'zh'),
    symbol: weather.symbol,
    temperatureMax: weather.temperatureMax,
    temperatureMin: weather.temperatureMin,
    precipitationMm: weather.precipitationMm,
    windKmh: weather.windKmh,
    humidity: weather.humidity,
    cloudCover: weather.cloudCover,
    partial: Boolean(weather.partial),
    coveredFrom: weather.coveredFrom,
    coveredTo: weather.coveredTo,
  }
}

const OUTPUT = {
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['ok', 'summary'],
    properties: {
      ok: { type: 'boolean' },
      summary: { type: 'string', description: '给人看的简要结果' },
      data: { type: 'string', description: '完整结构化 JSON（可省略）' },
    },
  },
  render: (_args, value) => {
    const detail = value.data && value.data.length <= 12_000 ? `\n\n${value.data}` : ''
    return text(`${value.summary}${detail}`)
  },
}

export function createWeatherTools(service) {
  const weatherForecastTool = {
    name: 'weather_forecast',
    description:
      '查询国内外城市某一天的天气预报，无需打开侧边栏。cities 省略时查询侧边栏已保存的城市；'
      + '日期是城市当地日历日期，可选范围以插件设置的参考时区为准（默认 DSH Host），今天起 7 天内（含今天，共 8 个日历日），这样跨时区批量查询可共用一个日期。'
      + '返回天气、最高/最低温、降水量、最大风速和湿度。批量查询逐个城市返回，单个城市失败不影响其他城市。'
      + '天气数据来自 MET Norway；中国城市使用内置行政区划坐标库，其他城市检索来自 Open-Meteo。',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        cities: {
          type: 'array',
          items: { type: 'string' },
          description: '城市名数组，如 ["北京","New York"]；同名城市可用竖线加国家提示，如 "Paris|France"。省略则使用已保存城市。一次最多 20 个。',
        },
        date: {
          type: 'string',
          description: '城市当地日历日期，格式 YYYY-MM-DD；可选范围以插件设置的参考时区为准（默认 DSH Host），今天起 7 天内（含今天，共 8 个日历日）。省略则取参考时区的今天。',
        },
        refresh: {
          type: 'boolean',
          description: '为 true 时忽略 10 分钟内存缓存并重新请求。',
        },
      },
    },
    timeoutMs: 60_000,
    output: OUTPUT,
    async execute(args = {}) {
      try {
        if (args.date !== undefined && args.date !== null && typeof args.date !== 'string') {
          return result(false, 'date 必须是 YYYY-MM-DD 字符串。')
        }
        if (args.cities !== undefined && !Array.isArray(args.cities)) {
          return result(false, 'cities 必须是城市名数组。')
        }
        const forecast = await service.forecast({
          date: args.date,
          cities: args.cities,
          refresh: Boolean(args.refresh),
        })
        const lines = forecast.results.map(weatherLine)
        const failures = forecast.results.filter((item) => !item.ok).length
        const successes = forecast.results.length - failures
        let summary
        if (!successes) {
          summary = `没有查到天气。\n${lines.join('\n')}\n${attribution}`
        } else {
          summary = `${successes} 个城市${forecast.date ? `在 ${forecast.date} ` : ''}的天气预报${failures ? `，${failures} 个失败` : ''}：\n${lines.join('\n')}\n${attribution}`
        }
        const data = JSON.stringify(
          {
            date: forecast.date,
            utcOffsetMinutes: forecast.utcOffsetMinutes,
            utcOffsetLabel: forecast.utcOffsetLabel,
            queriedAt: forecast.queriedAt,
            results: forecast.results.map(compactForecast),
          },
          null,
          2,
        )
        return result(Boolean(forecast.ok), summary, data)
      } catch (error) {
        return result(false, error?.message || String(error))
      }
    },
  }

  const weatherCitiesTool = {
    name: 'weather_cities',
    description:
      '管理侧边栏“DSH气象局”的已保存城市列表。add 批量添加并立即解析城市；list 查看；remove 移除；clear 清空（需要 confirm:true）。'
      + '保存城市后，weather_forecast 不传 cities 即可一次查询全部。',
    parameters: {
      type: 'object',
      additionalProperties: false,
      required: ['action'],
      properties: {
        action: {
          type: 'string',
          enum: ['list', 'add', 'remove', 'clear'],
          description: 'list 列表；add 批量添加；remove 移除；clear 清空。',
        },
        cities: {
          type: 'array',
          items: { type: 'string' },
          description: 'add：要添加的城市名数组，一次最多 20 个；最多保存 20 个城市。',
        },
        city: {
          type: 'string',
          description: 'remove：已保存城市的 id、名称或原始查询名。',
        },
        confirm: {
          type: 'boolean',
          description: 'clear：必须为 true 才执行清空。',
        },
      },
    },
    timeoutMs: 60_000,
    output: OUTPUT,
    async execute(args = {}) {
      try {
        const action = String(args.action || '')
        if (action === 'list') {
          const cities = await service.listCities()
          const summary = cities.length
            ? `已保存 ${cities.length} 个城市：\n${cities.map((city) => `- ${cityLabel(city)}${city.id ? `（id=${city.id}）` : ''}`).join('\n')}`
            : '还没有保存城市。用 weather_cities action=add 批量添加，或直接给 weather_forecast 传 cities。'
          return result(true, summary, JSON.stringify({ cities }, null, 2))
        }
        if (action === 'add') {
          if (!Array.isArray(args.cities) || !args.cities.length) {
            return result(false, 'add 需要非空的 cities 数组。')
          }
          const added = await service.addCities(args.cities)
          const parts = [`已添加 ${added.added.length} 个城市`]
          if (added.existing.length) parts.push(`跳过 ${added.existing.length} 个重复城市`)
          if (added.failed.length) parts.push(`${added.failed.length} 个失败`)
          const lines = parts.join('，') + '。'
          const problems = added.failed.map((item) => `- ${item.input}：${item.error}`).join('\n')
          const current = added.cities.map((city) => `- ${cityLabel(city)}`).join('\n')
          return result(
            added.added.length + added.existing.length > 0,
            `${lines}${problems ? `\n失败：\n${problems}` : ''}\n当前城市：\n${current || '（空）'}`,
            JSON.stringify(added, null, 2),
          )
        }
        if (action === 'remove') {
          if (!args.city) return result(false, 'remove 需要 city（id、名称或查询名）。')
          const removed = await service.removeCity(args.city)
          return result(
            true,
            `已移除 ${cityLabel(removed.removed)}。剩余 ${removed.cities.length} 个城市。`,
            JSON.stringify(removed, null, 2),
          )
        }
        if (action === 'clear') {
          if (args.confirm !== true) return result(false, '清空城市列表需要 confirm:true。')
          const cleared = await service.clearCities()
          return result(true, `已清空 ${cleared.cleared} 个已保存城市。`, JSON.stringify(cleared, null, 2))
        }
        return result(false, '未知 action；可用 list / add / remove / clear。')
      } catch (error) {
        return result(false, error?.message || String(error))
      }
    },
  }

  return [weatherForecastTool, weatherCitiesTool]
}
