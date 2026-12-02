import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const source = readFileSync(join(root, 'client.js'), 'utf8')

const offsetsMatch = source.match(/const UTC_OFFSET_OPTIONS = \[([\s\S]*?)\];/)
assert.ok(offsetsMatch, 'missing UTC offset options')
const offsets = offsetsMatch[1].split(',').map((value) => Number(value.trim())).filter(Number.isFinite)
for (const required of [-720, -570, -210, 0, 210, 270, 330, 345, 525, 570, 630, 765, 825, 840]) {
  assert.ok(offsets.includes(required), `missing UTC offset ${required}`)
}
assert.ok(offsets.every((value) => value >= -720 && value <= 840))

let bundle = null
const window = {
  __ModuleLoader__: {
    load(value) {
      bundle = value
    },
  },
}
const context = vm.createContext({
  window,
  console,
  Intl,
  Date,
  setTimeout,
  clearTimeout,
})
vm.runInContext(source, context, { filename: 'client.js' })
assert.equal(bundle?.id, '@local/dsh-weather')

const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useEffect() {},
  useMemo(factory) {
    return factory()
  },
  useRef(value) {
    return { current: value }
  },
  useState(value) {
    return [value, () => {}]
  },
}
const plugin = bundle.factory((request) => {
  assert.equal(request, 'react')
  return React
})

const languages = []
const dictionaries = []
const slots = []
const effects = []
const locale = {
  addLanguage(pack) {
    languages.push(pack)
    return () => {}
  },
  register(namespace, id, dictionary) {
    dictionaries.push({ namespace, id, dictionary })
    return () => {}
  },
  bind() {
    return (key) => key
  },
}
const ctx = {
  get(name) {
    return name === 'locale' ? locale : undefined
  },
  effect(callback, label) {
    effects.push(label)
    return callback()
  },
  slots: {
    inject(name) {
      slots.push(name)
    },
    register() {
      return {}
    },
  },
}

plugin.apply(ctx)

assert.deepEqual([...plugin.inject], ['slots', 'locale'])
assert.deepEqual(languages.map((pack) => pack.id), ['zh-TW', 'ko', 'ms'])
assert.deepEqual(dictionaries.map((entry) => entry.id).sort(), ['de', 'en', 'es', 'fr', 'ko', 'ms', 'zh', 'zh-TW'])
for (const entry of dictionaries) {
  assert.equal(Object.keys(entry.dictionary).length, 113, `${entry.id} dictionary is incomplete`)
}
assert.deepEqual(slots.sort(), ['main', 'sidebar.panellist'])
assert.ok(effects.length >= 11)

console.log('client locale wiring ok: 3 language packs, 8 dictionaries, 2 slots')
