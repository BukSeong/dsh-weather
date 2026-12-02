# DSH 气象局

在 DSH 左侧边栏增加一个天气面板：批量保存城市，选择“今天起 7 天内”的任意一天，一次查看全部城市的当日预报。Host 端同时注册原生工具，DSH 在其他任务中需要天气时可以直接调用，不必打开面板。

仓库：<https://github.com/BukSeong/dsh-weather>

## 安装

把本目录作为本地插件包安装：在 **DSH → Plugins → Add plugin** 选择本目录，或让 DSH 执行：

```text
plugin_manager install_bundle <本目录的绝对路径>
```

插件没有第三方运行时依赖，也不需要构建步骤。

## 使用界面

1. 打开左侧边栏的 **DSH气象局**。
2. 在 **城市** 输入框中输入或粘贴城市名，点击 **添加城市**（也可按 `Ctrl+Enter` / `Cmd+Enter`）。支持换行、逗号、分号分隔，例如：
   ```text
   北京、上海、广州
   London
   New York
   东京
   ```
3. 用日期输入框或 **今天 / 明天 / 后天 / 周X** 快捷按钮选择日期。
4. 面板会自动查询全部已保存城市，也可以点 **刷新**。
5. 单个城市卡片显示天气、最高/最低温、降水量、最大风速、湿度、云量和覆盖时段。点城市右侧的 **×** 移除，点 **清空城市** 并再次确认可清空列表。

城市名支持中文和英文。中国城市优先查内置行政区划坐标库（地级市和县级市），避免把“青岛”之类的地名误判到同名村镇；同名城市可用 `城市|省份` 提示（例如 `青岛|山东`），省份名本身会解析到省会。常见中文译名（如纽约、伦敦、温哥华、首尔、台北、奥克兰、罗马）已做规范化处理；生僻译名可改用英文名。

## 自动化调用

插件注册了两个 Host 原生工具，任何 DSH 会话都可以调用：

### `weather_forecast`

查询某一天的城市天气。`cities` 省略时使用侧边栏已保存的城市。

```json
{
  "cities": ["北京", "New York", "London"],
  "date": "2026-12-03"
}
```

- `date` 是城市当地的日历日期；可选范围以 DSH Host 的今天为锚点，共 8 个日历日（今天起 7 天内），跨时区批量查询因此可以共用一个日期。省略则取 Host 今天。
- `refresh: true` 可忽略 10 分钟缓存。
- 一次最多 20 个城市；单个城市失败不会影响其他城市。
- 返回每个城市的天气、最高/最低温、降水量、最大风速、湿度、云量，以及结构化 JSON。

### `weather_cities`

管理侧边栏的已保存城市：

```json
{ "action": "add", "cities": ["北京", "上海", "London"] }
```

```json
{ "action": "list" }
```

```json
{ "action": "remove", "city": "北京" }
```

```json
{ "action": "clear", "confirm": true }
```

自动化场景推荐直接给 `weather_forecast` 传 `cities`，这样不依赖界面上是否保存过城市。

## 数据与网络

- 天气：**MET Norway Locationforecast 2.0 compact**，全球逐小时预报，约覆盖未来 9 天；插件按城市当地时区汇总为当日预报。数据许可 **CC BY 4.0**，署名 MET Norway。
- 中国城市：**内置行政区划坐标库** `lib/china-cities.json`，覆盖地级市、自治州/地区/盟和县级市；由 [qfz9527/city-geo](https://github.com/qfz9527/city-geo) 派生，原始数据来自 Administrative-divisions-of-China 与百度地图，许可 **Mulan PSL v2**。运行时不会调用百度 API。
- 其他国家/地区：**Open-Meteo Geocoding API**，底层数据来自 **GeoNames**。
- 无需 API Key。
- 命中内置中国城市库时，只把城市坐标发送给 MET Norway；未命中或国外城市才会把城市名发送给 Open-Meteo。不会发送聊天内容或其他会话数据。
- 成功结果在 Host 内存中缓存 10 分钟；重启 DSH 后缓存清空。
- 城市列表保存在本机数据目录：Windows 为 `%LOCALAPPDATA%\dsh-weather\cities.json`。可用环境变量 `DSH_WEATHER_DATA_DIR` 覆盖。

## 范围与限制

- 日期范围以 **DSH Host 所在时区的今天**为锚点，共 8 个日历日（今天起 7 天内）；日期本身按城市当地日历解读，便于跨时区批量查询共用一个日期。选择今天时，MET Norway 只提供当前时刻之后的时段，因此卡片会标注“今日为剩余时段预报”。
- MET Norway 提供的是全球数值预报，不是当地气象台的实时预警；不包含空气质量、台风路径、灾害预警和降水概率。
- 中国地级市/县级市优先按内置库精确匹配，不再依赖 Open-Meteo 的排序；不在地级市或县级市库中的区县名会回退到 Open-Meteo。国外同名地点需要更精确时，请使用 `城市|国家/地区` 提示（例如 `Paris|France`）或更完整的名称。逗号始终作为批量分隔符，不会作为国家提示。
- `城市|省份` 与城市实际省份不符时会明确报错，避免静默返回同名村镇。
- 插件停用后，侧边栏入口和两个工具会同时移除；已保存的城市文件保留，重新启用后继续使用。

## 开发

```powershell
cd dsh-weather
node --check index.js
node --check client.js
node scripts/build-china-cities.mjs   # 仅在更新中国城市数据时运行，首次会自动下载 city-geo 源数据
node test/host.test.mjs               # Host 工具注册与 webServer 延迟注入
node test/smoke.mjs
```

`test/smoke.mjs` 会访问 Open-Meteo 与 MET Norway，并写入一个临时目录，不会改动真实城市列表。第三方数据与许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 故障排查

侧边栏显示“未连接到插件后端”时，先刷新页面；仍失败则检查 `http://127.0.0.1:<DSH端口>/dsh-weather/api/health`。Host 端 API 会等待 `webServer` 服务可用后再注册，而不是在冷启动时直接放弃注册。
