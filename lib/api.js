const PREFIX = '/dsh-weather/api'
const MAX_BODY_BYTES = 128 * 1024

function send(response, status, payload) {
  const body = JSON.stringify(payload)
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'content-length': Buffer.byteLength(body),
  })
  response.end(body)
}

function statusOf(error) {
  const status = Number(error?.status)
  if (Number.isInteger(status) && status >= 400 && status <= 599) return status
  return 500
}

function fail(response, error) {
  const status = statusOf(error)
  send(response, status, {
    ok: false,
    code: error?.code || 'ERROR',
    error: error?.message || String(error),
  })
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    let settled = false
    request.on('data', (chunk) => {
      if (settled) return
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        settled = true
        reject(Object.assign(new Error('请求体过大。'), { code: 'BODY_TOO_LARGE', status: 413 }))
        request.destroy()
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => {
      if (settled) return
      settled = true
      if (!chunks.length) {
        resolve({})
        return
      }
      try {
        const text = Buffer.concat(chunks).toString('utf8')
        resolve(text.trim() ? JSON.parse(text) : {})
      } catch {
        reject(Object.assign(new Error('请求体不是合法 JSON。'), { code: 'BAD_JSON', status: 400 }))
      }
    })
    request.on('error', (error) => {
      if (settled) return
      settled = true
      reject(error)
    })
  })
}

function isLoopbackHost(hostHeader) {
  const hostname = String(hostHeader || '').replace(/:\d+$/, '').replace(/^\[|\]$/g, '').toLowerCase()
  return ['127.0.0.1', 'localhost', '::1', '0:0:0:0:0:0:0:1'].includes(hostname)
}

/**
 * The panel is served by the same DSH web origin, so a same-origin JSON API is
 * narrower than a general Remote and works without exposing a new command type.
 */
export function registerWeatherApi(webServer, service) {
  return webServer.register({
    kind: 'prefix',
    path: PREFIX,
    handler: async (request, response) => {
      if (!isLoopbackHost(request.headers.host)) {
        send(response, 403, { ok: false, code: 'FORBIDDEN', error: '仅接受本机请求。' })
        return
      }
      const origin = request.headers.origin
      if (origin) {
        const host = String(request.headers.host || '')
        if (origin !== `http://${host}` && origin !== `https://${host}`) {
          send(response, 403, { ok: false, code: 'FORBIDDEN', error: '请求来源不受支持。' })
          return
        }
      }

      const url = new URL(request.url || '/', 'http://127.0.0.1')
      const path = url.pathname.startsWith(PREFIX)
        ? url.pathname.slice(PREFIX.length) || '/'
        : url.pathname
      const method = request.method || 'GET'
      if (method !== 'GET' && !/^application\/json(?:\s*;|$)/i.test(String(request.headers['content-type'] || ''))) {
        send(response, 415, { ok: false, code: 'BAD_REQUEST', error: '请求体必须使用 application/json。' })
        return
      }

      try {
        if (method === 'GET' && (path === '/' || path === '/state')) {
          send(response, 200, await service.state())
          return
        }
        if (method === 'GET' && path === '/health') {
          send(response, 200, { ok: true, panel: 'dsh-weather' })
          return
        }
        if (method === 'POST' && path === '/settings') {
          const body = await readJson(request)
          send(response, 200, await service.setUtcOffset(body.utcOffsetMinutes))
          return
        }
        if (method === 'POST' && path === '/forecast') {
          const body = await readJson(request)
          const forecast = await service.forecast({
            date: typeof body.date === 'string' ? body.date : undefined,
            cities: Array.isArray(body.cities) || typeof body.cities === 'string' ? body.cities : undefined,
            refresh: Boolean(body.refresh),
          })
          send(response, 200, forecast)
          return
        }
        if (method === 'POST' && path === '/cities/add') {
          const body = await readJson(request)
          if (typeof body.cities !== 'string' && !Array.isArray(body.cities)) {
            throw Object.assign(new Error('cities 必须是城市名数组或字符串。'), { code: 'BAD_REQUEST', status: 400 })
          }
          send(response, 200, await service.addCities(body.cities))
          return
        }
        if (method === 'POST' && path === '/cities/remove') {
          const body = await readJson(request)
          send(response, 200, await service.removeCity(body.id || body.city))
          return
        }
        if (method === 'POST' && path === '/cities/clear') {
          const body = await readJson(request)
          if (body.confirm !== true) {
            throw Object.assign(new Error('清空城市列表需要确认。'), { code: 'CONFIRM_REQUIRED', status: 400 })
          }
          send(response, 200, await service.clearCities())
          return
        }
        send(response, 404, { ok: false, code: 'NOT_FOUND', error: '未知接口。' })
      } catch (error) {
        fail(response, error)
      }
    },
  })
}
