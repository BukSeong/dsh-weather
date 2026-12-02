import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const sourcePath = join(root, 'test', 'city-geo-source.json')

let sourceText
try {
  sourceText = readFileSync(sourcePath, 'utf8')
} catch (error) {
  if (error?.code !== 'ENOENT') throw error
  const url = 'https://cdn.jsdelivr.net/gh/qfz9527/city-geo@master/data.json'
  console.log(`fetching ${url}`)
  const response = await fetch(url)
  if (!response.ok) throw new Error(`city-geo download failed: HTTP ${response.status}`)
  sourceText = await response.text()
  writeFileSync(sourcePath, sourceText, 'utf8')
}

const source = JSON.parse(sourceText)

const ETHNIC = /(?:(?:蒙古|回|藏|维吾尔|苗|彝|壮|布依|朝鲜|满|侗|瑶|白|土家|哈尼|哈萨克|傣|黎|傈僳|佤|畲|高山|拉祜|水|东乡|纳西|景颇|柯尔克孜|土|达斡尔|仫佬|羌|布朗|撒拉|毛南|仡佬|锡伯|阿昌|普米|塔吉克|怒|乌孜别克|俄罗斯|鄂温克|德昂|保安|裕固|京|塔塔尔|独龙|鄂伦春|赫哲|门巴|珞巴|基诺)族?)+$/

function provinceShort(name) {
  return String(name || '')
    .replace(/(?:壮族|回族|维吾尔)?自治区$/, '')
    .replace(/省$/, '')
    .replace(/市$/, '')
}

function cityNames(fullName) {
  const base = String(fullName)
    .replace(/市$/, '')
    .replace(/地区$/, '')
    .replace(/盟$/, '')
    .replace(/自治州$/, '')
  const short = base.replace(ETHNIC, '') || base
  return { name: short, base, full: String(fullName) }
}

const rows = source.filter(
  (row) =>
    !row.area
    && row.city
    && row.city !== '市辖区'
    && !['省直辖县级行政区划', '自治区直辖县级行政区划', '县'].includes(row.city)
    && Number.isFinite(Number(row.lat))
    && Number.isFinite(Number(row.lng)),
)

const cities = []
const seen = new Set()

for (const row of rows) {
  const names = cityNames(row.city)
  const province = provinceShort(row.province)
  const key = `${names.name}|${province}`
  if (!names.name || seen.has(key)) continue
  seen.add(key)
  cities.push([names.name, names.full, province, Number(row.lat), Number(row.lng)])
}

// County-level cities are useful when someone types 义乌 or 昆山 rather than a
// prefecture name. Only take rows whose parent is a real city and whose center
// coordinates are present; placeholder rows repeat a province centroid.
for (const row of source) {
  if (!row.area || !row.area.endsWith('市') || row.area === '市辖区') continue
  if (['省直辖县级行政区划', '自治区直辖县级行政区划', '县'].includes(row.city)) continue
  if (!Number.isFinite(Number(row.lat)) || !Number.isFinite(Number(row.lng))) continue
  const names = cityNames(row.area)
  const province = provinceShort(row.province)
  const key = `${names.name}|${province}`
  if (!names.name || seen.has(key)) continue
  seen.add(key)
  cities.push([names.name, names.full, province, Number(row.lat), Number(row.lng)])
}

// The four direct-controlled municipalities are represented as "市辖区" rows.
for (const row of source) {
  if (row.area || row.city !== '市辖区') continue
  const full = row.province
  const name = provinceShort(full)
  if (!name || !Number.isFinite(Number(row.lat)) || !Number.isFinite(Number(row.lng))) continue
  const key = `${name}|${name}`
  if (seen.has(key)) continue
  seen.add(key)
  cities.push([name, full, name, Number(row.lat), Number(row.lng)])
}

cities.sort((a, b) => a[0].localeCompare(b[0], 'zh-CN'))

const payload = {
  version: 1,
  source: 'qfz9527/city-geo (Mulan PSL v2); upstream: Administrative-divisions-of-China and Baidu Maps',
  cities: cities.map(([name, fullName, province, lat, lon]) => [
    name,
    fullName,
    province,
    Number(lat.toFixed(5)),
    Number(lon.toFixed(5)),
  ]),
}

writeFileSync(join(root, 'lib', 'china-cities.json'), `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
console.log(`wrote ${payload.cities.length} Chinese cities`)
console.log(payload.cities.filter((city) => ['青岛', '大连', '厦门', '绍兴', '宜昌'].includes(city[0])))
