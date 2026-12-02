import assert from 'node:assert/strict'

import { apply, inject } from '../index.js'

const tools = []
const injections = []
const effects = []

const ctx = {
  effect(callback, label) {
    const dispose = callback()
    effects.push({ label, dispose })
    return dispose
  },
  tools: {
    register(tool) {
      tools.push(tool.name)
      return () => {}
    },
  },
  inject(dependencies, callback) {
    injections.push({ dependencies, callback })
    return { dispose() {} }
  },
}

apply(ctx)

assert.deepEqual(inject, ['tools'])
assert.deepEqual(tools.sort(), ['weather_cities', 'weather_forecast'])
assert.equal(effects.length, 2)
assert.equal(injections.length, 1)
assert.deepEqual([...injections[0].dependencies], ['webServer'])

let route = null
const webCtx = {
  effect(callback) {
    return callback()
  },
  webServer: {
    register(candidate) {
      route = candidate
      return () => {}
    },
  },
}
injections[0].callback(webCtx)

assert.equal(route.kind, 'prefix')
assert.equal(route.path, '/dsh-weather/api')
assert.equal(typeof route.handler, 'function')

console.log('host wiring ok: tools registered, sidebar API waits for webServer')
