import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const source = readFileSync(join(root, 'client.js'), 'utf8')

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
  assert.equal(Object.keys(entry.dictionary).length, 104, `${entry.id} dictionary is incomplete`)
}
assert.deepEqual(slots.sort(), ['main', 'sidebar.panellist'])
assert.ok(effects.length >= 11)

console.log('client locale wiring ok: 3 language packs, 8 dictionaries, 2 slots')
