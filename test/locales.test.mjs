import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const source = readFileSync(join(root, 'client.js'), 'utf8')

const dictionaryNames = ['ZH', 'EN', 'ZH_TW', 'ES', 'KO', 'FR', 'DE', 'MS']
const dictionaries = {}

for (const name of dictionaryNames) {
  const match = source.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n    \\})`))
  assert.ok(match, `missing ${name} dictionary`)
  dictionaries[name] = Function(`return (${match[1]})`)()
}

const baselineKeys = Object.keys(dictionaries.EN).sort()
assert.equal(baselineKeys.length, 113)

const placeholders = (value) => [...String(value).matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort().join(',')

for (const [name, dictionary] of Object.entries(dictionaries)) {
  assert.deepEqual(Object.keys(dictionary).sort(), baselineKeys, `${name} key set differs`)
  for (const key of baselineKeys) {
    assert.equal(typeof dictionary[key], 'string', `${name}.${key} is not a string`)
    assert.notEqual(dictionary[key].length, 0, `${name}.${key} is empty`)
    assert.equal(
      placeholders(dictionary[key]),
      placeholders(dictionaries.EN[key]),
      `${name}.${key} changed placeholders`,
    )
    assert.ok(!/[\u200B\uFEFF]/.test(dictionary[key]), `${name}.${key} contains a zero-width character`)
  }
}

const localeIds = ['en', 'zh', 'zh-TW', 'es', 'ko', 'fr', 'de', 'ms']
for (const id of localeIds) {
  const file = join(root, 'locale', `${id}.json`)
  const locale = JSON.parse(readFileSync(file, 'utf8'))
  assert.equal(typeof locale.meta?.title, 'string', `${id} meta.title missing`)
  assert.equal(typeof locale.meta?.description, 'string', `${id} meta.description missing`)
  assert.ok(locale.meta.title.length > 0, `${id} meta.title empty`)
  assert.ok(locale.meta.description.length > 0, `${id} meta.description empty`)
}

for (const id of ['zh-TW', 'ko', 'ms']) {
  assert.ok(source.includes(`id: '${id}'`), `language pack ${id} is not registered`)
}
const registeredDictionaries = {
  'zh-TW': 'ZH_TW',
  es: 'ES',
  ko: 'KO',
  fr: 'FR',
  de: 'DE',
  ms: 'MS',
}
for (const [id, constant] of Object.entries(registeredDictionaries)) {
  assert.ok(source.includes(`'${id}': ${constant}`), `dictionary ${id} is not registered`)
}

console.log('locale resources ok: 8 dictionaries, 8 metadata files, language packs registered')
