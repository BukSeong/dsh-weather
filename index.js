import { homedir } from 'node:os'
import { join } from 'node:path'

import { registerWeatherApi } from './lib/api.js'
import { WeatherService } from './lib/service.js'
import { createWeatherTools } from './lib/tools.js'

export const name = 'dsh-weather'
export const inject = ['tools']

function defaultDataDir() {
  if (process.env.DSH_WEATHER_DATA_DIR) return process.env.DSH_WEATHER_DATA_DIR
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    return join(process.env.LOCALAPPDATA, 'dsh-weather')
  }
  if (process.env.XDG_DATA_HOME) return join(process.env.XDG_DATA_HOME, 'dsh-weather')
  return join(homedir(), '.local', 'share', 'dsh-weather')
}

export function apply(ctx) {
  const service = new WeatherService({ dataDir: defaultDataDir() })
  const [forecastTool, citiesTool] = createWeatherTools(service)

  ctx.effect(() => ctx.tools.register(forecastTool), 'dsh-weather: weather_forecast tool')
  ctx.effect(() => ctx.tools.register(citiesTool), 'dsh-weather: weather_cities tool')

  // The API must wait for webServer: a cold boot mounts this plugin before the
  // Web server service exists. Keeping the tools outside this injected child
  // lets headless profiles use the forecast tools even without a Web server.
  ctx.inject(['webServer'], (webCtx) => {
    webCtx.effect(
      () => registerWeatherApi(webCtx.webServer, service),
      'dsh-weather: sidebar API',
    )
  })
}
