window.__ModuleLoader__.load({
  id: '@local/dsh-weather',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState } = React;

    const NS = 'dshWeather';
    const PANEL_ID = 'dsh-weather';
    const API = '/dsh-weather/api';

    const ZH = {
      "panel.title": "DSH气象局",
      "panel.subtitle": "国内外城市 · 今天起 7 天逐日预报",
      "panel.badge": "批量",
      "date.label": "日期",
      "date.rangeHint": "今天起 7 天内（共 8 个日历日）",
      "date.today": "今天",
      "date.tomorrow": "明天",
      "date.dayAfter": "后天",
      "city.title": "城市",
      "city.count": "已保存 {n} 个",
      "city.placeholder": "输入城市名，可一次粘贴多个\n例如：北京、上海、London、New York",
      "city.add": "添加城市",
      "city.adding": "解析中…",
      "city.hint": "换行、逗号、分号分隔；同名城市可用 城市|国家",
      "city.empty": "还没有城市。添加一个或多个城市后，即可批量查询。",
      "city.remove": "移除 {name}",
      "city.clear": "清空城市",
      "city.clearArmed": "再点一次清空",
      "city.clearCancel": "取消",
      "city.listLabel": "已保存城市",
      "query.run": "查询天气",
      "query.running": "查询中…",
      "query.refresh": "刷新",
      "query.hint": "一次查询全部已保存城市",
      "result.title": "{date} 的预报",
      "result.count": "{n} 个城市",
      "result.loading": "正在查询天气预报…",
      "result.empty": "选择日期后查看预报",
      "result.emptyHint": "添加城市后，这里会显示每个城市的天气卡片。",
      "result.failed": "查询失败",
      "result.retry": "重试",
      "result.todayPartial": "今日为剩余时段预报",
      "result.cached": "缓存",
      "result.coverage": "覆盖 {from}–{to}",
      "result.noCities": "还没有可查询的城市",
      "result.noCitiesHint": "在城市面板中批量添加城市，或使用 weather_forecast 工具直接传入城市。",
      "result.partialFail": "{n} 个城市查询失败",
      "result.updated": "{time} 更新",
      "metric.high": "最高",
      "metric.low": "最低",
      "metric.precip": "降水",
      "metric.wind": "最大风速",
      "metric.humidity": "湿度",
      "metric.cloud": "云量",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "晴",
      "cond.fair": "晴间多云",
      "cond.partly-cloudy": "多云",
      "cond.cloudy": "阴",
      "cond.fog": "雾",
      "cond.rain": "雨",
      "cond.heavy-rain": "大雨",
      "cond.shower": "阵雨",
      "cond.sleet": "雨夹雪",
      "cond.snow": "雪",
      "cond.thunder": "雷雨",
      "cond.unknown": "天气未知",
      "notice.added": "已添加 {n} 个城市",
      "notice.existing": "跳过 {n} 个重复城市",
      "notice.failed": "{n} 个城市未找到",
      "notice.removed": "已移除 {name}",
      "notice.cleared": "已清空 {n} 个城市",
      "notice.addError": "添加失败：{message}",
      "notice.removeError": "移除失败：{message}",
      "notice.clearError": "清空失败：{message}",
      "notice.queryError": "查询失败：{message}",
      "notice.dismiss": "关闭通知",
      "notice.sep": "，",
      "notice.detailSep": "：",
      "state.loading": "正在连接 DSH 气象局…",
      "state.offline": "无法连接插件后端",
      "state.offlineHint": "请确认插件已启用，然后重试。",
      "state.retry": "重试",
      "error.NOT_FOUND": "没有找到这个城市，请尝试更完整的名称或英文名。",
      "error.INVALID_CITY": "城市名无效。",
      "error.DATE_INVALID": "日期格式无效。",
      "error.DATE_OUT_OF_RANGE": "日期超出范围：只能查询今天起 7 天内。",
      "error.NO_CITIES": "还没有可查询的城市。",
      "error.NO_DATA": "该日期暂无逐小时预报，请换一天或稍后重试。",
      "error.NETWORK": "网络连接失败，请检查网络后重试。",
      "error.TIMEOUT": "请求超时，请稍后重试。",
      "error.UPSTREAM": "天气服务暂时不可用，请稍后重试。",
      "error.RATE_LIMITED": "请求过于频繁，请稍后重试。",
      "error.LIMIT": "数量超过上限，请减少城市后重试。",
      "error.BAD_JSON": "请求格式有误，请重试。",
      "error.BAD_REQUEST": "请求参数有误，请检查后重试。",
      "error.BODY_TOO_LARGE": "一次提交的内容过多，请减少城市数量。",
      "error.CONFIRM_REQUIRED": "需要确认后才能清空。",
      "error.FORBIDDEN": "请求来源不受支持。",
      "error.ERROR": "插件内部错误，请稍后重试。",
      "footer.source": "天气：MET Norway（CC BY 4.0）· 地理：本地中国城市库 / Open-Meteo",
      "footer.cache": "结果缓存 10 分钟",
      "footer.automation": "自动化工具：weather_forecast / weather_cities",
      "aria.panel": "DSH气象局面板",
      "aria.date": "选择预报日期",
      "aria.cityInput": "批量输入城市名",
      "aria.results": "天气预报结果",
      "aria.dismiss": "关闭通知",
      "aria.remove": "移除 {name}",
      "aria.refresh": "刷新天气预报",
      "misc.unknownCity": "未知城市",
      "misc.range": "—",
      "settings.language": "语言",
      "settings.timezone": "时区",
      "settings.languageHint": "将切换整个 DSH 界面的语言。",
      "settings.timezoneHint": "用于计算“今天”和日期范围；城市预报仍按各自当地日期。",
      "settings.saving": "保存中…",
      "settings.savedTimezone": "时区已设为 {zone}。",
      "settings.languageError": "切换语言失败：{message}",
      "settings.timezoneError": "保存时区失败：{message}",
      "error.INVALID_OFFSET": "时区偏移无效。"
    };

    const EN = {
      "panel.title": "DSH Weather Bureau",
      "panel.subtitle": "Cities at home and abroad · daily forecasts for the next 7 days",
      "panel.badge": "Batch",
      "date.label": "Date",
      "date.rangeHint": "Today through 7 days ahead (8 calendar days)",
      "date.today": "Today",
      "date.tomorrow": "Tomorrow",
      "date.dayAfter": "In 2 days",
      "city.title": "Cities",
      "city.count": "{n} saved",
      "city.placeholder": "Type city names; paste several at once\nFor example: Beijing, Shanghai, London, New York",
      "city.add": "Add cities",
      "city.adding": "Resolving…",
      "city.hint": "Separate with new lines, commas, or semicolons; use City|Country for ambiguous names",
      "city.empty": "No cities yet. Add one or more cities to query them together.",
      "city.remove": "Remove {name}",
      "city.clear": "Clear cities",
      "city.clearArmed": "Click again to clear",
      "city.clearCancel": "Cancel",
      "city.listLabel": "Saved cities",
      "query.run": "Get forecast",
      "query.running": "Querying…",
      "query.refresh": "Refresh",
      "query.hint": "Queries every saved city at once",
      "result.title": "Forecast for {date}",
      "result.count": "{n} cities",
      "result.loading": "Fetching the forecast…",
      "result.empty": "Pick a date to see the forecast",
      "result.emptyHint": "After you add cities, each one gets a weather card here.",
      "result.failed": "Forecast failed",
      "result.retry": "Retry",
      "result.todayPartial": "Remaining hours of today",
      "result.cached": "Cached",
      "result.coverage": "Covers {from}–{to}",
      "result.noCities": "No cities to query yet",
      "result.noCitiesHint": "Add cities in the Cities box, or pass cities directly through the weather_forecast tool.",
      "result.partialFail": "{n} cities failed",
      "result.updated": "Updated {time}",
      "metric.high": "High",
      "metric.low": "Low",
      "metric.precip": "Precipitation",
      "metric.wind": "Max wind",
      "metric.humidity": "Humidity",
      "metric.cloud": "Cloud cover",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "Clear",
      "cond.fair": "Fair",
      "cond.partly-cloudy": "Partly cloudy",
      "cond.cloudy": "Cloudy",
      "cond.fog": "Fog",
      "cond.rain": "Rain",
      "cond.heavy-rain": "Heavy rain",
      "cond.shower": "Showers",
      "cond.sleet": "Sleet",
      "cond.snow": "Snow",
      "cond.thunder": "Thunderstorms",
      "cond.unknown": "Unknown",
      "notice.added": "Added {n} cities",
      "notice.existing": "Skipped {n} duplicate cities",
      "notice.failed": "{n} cities not found",
      "notice.removed": "Removed {name}",
      "notice.cleared": "Cleared {n} cities",
      "notice.addError": "Could not add cities: {message}",
      "notice.removeError": "Could not remove the city: {message}",
      "notice.clearError": "Could not clear cities: {message}",
      "notice.queryError": "Forecast failed: {message}",
      "notice.dismiss": "Dismiss notification",
      "notice.sep": ", ",
      "notice.detailSep": ": ",
      "state.loading": "Connecting to DSH Weather Bureau…",
      "state.offline": "Cannot reach the plugin backend",
      "state.offlineHint": "Make sure the plugin is enabled, then retry.",
      "state.retry": "Retry",
      "error.NOT_FOUND": "City not found. Try a fuller name or the English name.",
      "error.INVALID_CITY": "The city name is not valid.",
      "error.DATE_INVALID": "The date format is not valid.",
      "error.DATE_OUT_OF_RANGE": "That date is outside the range: use today through the next 7 days.",
      "error.NO_CITIES": "There are no cities to query.",
      "error.NO_DATA": "No hourly forecast is available for that date. Try another day or retry later.",
      "error.NETWORK": "Network connection failed. Check the connection and retry.",
      "error.TIMEOUT": "The request timed out. Try again shortly.",
      "error.UPSTREAM": "The weather service is temporarily unavailable. Try again shortly.",
      "error.RATE_LIMITED": "Too many requests. Try again shortly.",
      "error.LIMIT": "The limit was exceeded. Remove some cities and retry.",
      "error.BAD_JSON": "The request was malformed. Try again.",
      "error.BAD_REQUEST": "The request parameters are not valid. Check them and retry.",
      "error.BODY_TOO_LARGE": "Too much text was submitted. Add fewer cities at once.",
      "error.CONFIRM_REQUIRED": "Confirmation is required before clearing.",
      "error.FORBIDDEN": "The request origin is not supported.",
      "error.ERROR": "The plugin hit an internal error. Try again shortly.",
      "footer.source": "Weather: MET Norway (CC BY 4.0) · Geocoding: local China cities / Open-Meteo",
      "footer.cache": "Results cached for 10 minutes",
      "footer.automation": "Automation tools: weather_forecast / weather_cities",
      "aria.panel": "DSH Weather Bureau panel",
      "aria.date": "Choose a forecast date",
      "aria.cityInput": "Enter multiple city names",
      "aria.results": "Weather forecast results",
      "aria.dismiss": "Dismiss notification",
      "aria.remove": "Remove {name}",
      "aria.refresh": "Refresh the forecast",
      "misc.unknownCity": "Unknown city",
      "misc.range": "—",
      "settings.language": "Language",
      "settings.timezone": "Time zone",
      "settings.languageHint": "Changes the language of the whole DSH interface.",
      "settings.timezoneHint": "Used for today and the date range; each city forecast still uses its local date.",
      "settings.saving": "Saving…",
      "settings.savedTimezone": "Time zone set to {zone}.",
      "settings.languageError": "Could not change the language: {message}",
      "settings.timezoneError": "Could not save the time zone: {message}",
      "error.INVALID_OFFSET": "The time zone offset is not valid."
    };

    const ZH_TW = {
      "panel.title": "DSH氣象局",
      "panel.subtitle": "國內外城市 · 今天起 7 天逐日預報",
      "panel.badge": "批量",
      "date.label": "日期",
      "date.rangeHint": "今天起 7 天內（共 8 個日曆日）",
      "date.today": "今天",
      "date.tomorrow": "明天",
      "date.dayAfter": "後天",
      "city.title": "城市",
      "city.count": "已儲存 {n} 個",
      "city.placeholder": "輸入城市名，可一次貼上多個\n例如：北京、上海、London、New York",
      "city.add": "新增城市",
      "city.adding": "解析中…",
      "city.hint": "換行、逗號、分號分隔；同名城市可用 城市|國家",
      "city.empty": "還沒有城市。新增一個或多個城市後，即可批量查詢。",
      "city.remove": "移除 {name}",
      "city.clear": "清空城市",
      "city.clearArmed": "再點一次清空",
      "city.clearCancel": "取消",
      "city.listLabel": "已儲存城市",
      "query.run": "查詢天氣",
      "query.running": "查詢中…",
      "query.refresh": "重新整理",
      "query.hint": "一次查詢全部已儲存城市",
      "result.title": "{date} 的預報",
      "result.count": "{n} 個城市",
      "result.loading": "正在查詢天氣預報…",
      "result.empty": "選擇日期後查看預報",
      "result.emptyHint": "新增城市後，這裡會顯示每個城市的天氣卡片。",
      "result.failed": "查詢失敗",
      "result.retry": "重試",
      "result.todayPartial": "今日為剩餘時段預報",
      "result.cached": "快取",
      "result.coverage": "涵蓋 {from}–{to}",
      "result.noCities": "還沒有可查詢的城市",
      "result.noCitiesHint": "在城市面板中批量新增城市，或使用 weather_forecast 工具直接傳入城市。",
      "result.partialFail": "{n} 個城市查詢失敗",
      "result.updated": "{time} 更新",
      "metric.high": "最高",
      "metric.low": "最低",
      "metric.precip": "降水",
      "metric.wind": "最大風速",
      "metric.humidity": "濕度",
      "metric.cloud": "雲量",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "晴",
      "cond.fair": "晴時多雲",
      "cond.partly-cloudy": "多雲",
      "cond.cloudy": "陰",
      "cond.fog": "霧",
      "cond.rain": "雨",
      "cond.heavy-rain": "大雨",
      "cond.shower": "陣雨",
      "cond.sleet": "雨夾雪",
      "cond.snow": "雪",
      "cond.thunder": "雷雨",
      "cond.unknown": "天氣未知",
      "notice.added": "已新增 {n} 個城市",
      "notice.existing": "略過 {n} 個重複城市",
      "notice.failed": "{n} 個城市找不到",
      "notice.removed": "已移除 {name}",
      "notice.cleared": "已清空 {n} 個城市",
      "notice.addError": "新增失敗：{message}",
      "notice.removeError": "移除失敗：{message}",
      "notice.clearError": "清空失敗：{message}",
      "notice.queryError": "查詢失敗：{message}",
      "notice.dismiss": "關閉通知",
      "notice.sep": "，",
      "notice.detailSep": "：",
      "state.loading": "正在連線 DSH 氣象局…",
      "state.offline": "無法連線外掛後端",
      "state.offlineHint": "請確認外掛已啟用，然後重試。",
      "state.retry": "重試",
      "error.NOT_FOUND": "找不到這個城市，請嘗試更完整的名稱或英文名。",
      "error.INVALID_CITY": "城市名稱無效。",
      "error.DATE_INVALID": "日期格式無效。",
      "error.DATE_OUT_OF_RANGE": "日期超出範圍：只能查詢今天起 7 天內。",
      "error.NO_CITIES": "還沒有可查詢的城市。",
      "error.NO_DATA": "該日期暫無逐小時預報，請換一天或稍後重試。",
      "error.NETWORK": "網路連線失敗，請檢查網路後重試。",
      "error.TIMEOUT": "請求逾時，請稍後重試。",
      "error.UPSTREAM": "天氣服務暫時無法使用，請稍後重試。",
      "error.RATE_LIMITED": "請求過於頻繁，請稍後重試。",
      "error.LIMIT": "數量超過上限，請減少城市後重試。",
      "error.BAD_JSON": "請求格式有誤，請重試。",
      "error.BAD_REQUEST": "請求參數有誤，請檢查後重試。",
      "error.BODY_TOO_LARGE": "一次提交的內容過多，請減少城市數量。",
      "error.CONFIRM_REQUIRED": "需要確認後才能清空。",
      "error.FORBIDDEN": "請求來源不受支援。",
      "error.ERROR": "外掛內部錯誤，請稍後重試。",
      "footer.source": "天氣：MET Norway（CC BY 4.0）· 地理：本地中國城市庫 / Open-Meteo",
      "footer.cache": "結果快取 10 分鐘",
      "footer.automation": "自動化工具：weather_forecast / weather_cities",
      "aria.panel": "DSH氣象局面板",
      "aria.date": "選擇預報日期",
      "aria.cityInput": "批量輸入城市名",
      "aria.results": "天氣預報結果",
      "aria.dismiss": "關閉通知",
      "aria.remove": "移除 {name}",
      "aria.refresh": "重新整理天氣預報",
      "misc.unknownCity": "未知城市",
      "misc.range": "—",
      "settings.language": "語言",
      "settings.timezone": "時區",
      "settings.languageHint": "將切換整個 DSH 介面的語言。",
      "settings.timezoneHint": "用於計算「今天」和日期範圍；城市預報仍按各自當地日期。",
      "settings.saving": "儲存中…",
      "settings.savedTimezone": "時區已設為 {zone}。",
      "settings.languageError": "切換語言失敗：{message}",
      "settings.timezoneError": "儲存時區失敗：{message}",
      "error.INVALID_OFFSET": "時區偏移無效。"
    };

    const ES = {
      "panel.title": "DSH Meteorología",
      "panel.subtitle": "Ciudades de China y del mundo · pronóstico diario para los próximos 7 días",
      "panel.badge": "Lote",
      "date.label": "Fecha",
      "date.rangeHint": "Desde hoy hasta 7 días adelante (8 días naturales)",
      "date.today": "Hoy",
      "date.tomorrow": "Mañana",
      "date.dayAfter": "Pasado mañana",
      "city.title": "Ciudades",
      "city.count": "{n} guardadas",
      "city.placeholder": "Escribe nombres de ciudades; puedes pegar varios a la vez\nPor ejemplo: Pekín, Shanghái, London, New York",
      "city.add": "Añadir ciudades",
      "city.adding": "Resolviendo…",
      "city.hint": "Separa con saltos de línea, comas o punto y coma; usa Ciudad|País para nombres ambiguos",
      "city.empty": "Aún no hay ciudades. Añade una o varias para consultarlas juntas.",
      "city.remove": "Eliminar {name}",
      "city.clear": "Borrar ciudades",
      "city.clearArmed": "Haz clic otra vez para borrar",
      "city.clearCancel": "Cancelar",
      "city.listLabel": "Ciudades guardadas",
      "query.run": "Ver pronóstico",
      "query.running": "Consultando…",
      "query.refresh": "Actualizar",
      "query.hint": "Consulta todas las ciudades guardadas a la vez",
      "result.title": "Pronóstico del {date}",
      "result.count": "{n} ciudades",
      "result.loading": "Obteniendo el pronóstico…",
      "result.empty": "Elige una fecha para ver el pronóstico",
      "result.emptyHint": "Cuando añadas ciudades, cada una tendrá su tarjeta del tiempo aquí.",
      "result.failed": "Error en la consulta",
      "result.retry": "Reintentar",
      "result.todayPartial": "Horas restantes de hoy",
      "result.cached": "En caché",
      "result.coverage": "Cubre {from}–{to}",
      "result.noCities": "Aún no hay ciudades que consultar",
      "result.noCitiesHint": "Añade ciudades en el panel Ciudades o pasa ciudades directamente con la herramienta weather_forecast.",
      "result.partialFail": "{n} ciudades fallaron",
      "result.updated": "Actualizado a las {time}",
      "metric.high": "Máx.",
      "metric.low": "Mín.",
      "metric.precip": "Precipitación",
      "metric.wind": "Viento máx.",
      "metric.humidity": "Humedad",
      "metric.cloud": "Nubosidad",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "Despejado",
      "cond.fair": "Poco nuboso",
      "cond.partly-cloudy": "Parcialmente nublado",
      "cond.cloudy": "Nublado",
      "cond.fog": "Niebla",
      "cond.rain": "Lluvia",
      "cond.heavy-rain": "Lluvia intensa",
      "cond.shower": "Chubascos",
      "cond.sleet": "Aguanieve",
      "cond.snow": "Nieve",
      "cond.thunder": "Tormentas",
      "cond.unknown": "Desconocido",
      "notice.added": "Se añadieron {n} ciudades",
      "notice.existing": "Se omitieron {n} ciudades duplicadas",
      "notice.failed": "No se encontraron {n} ciudades",
      "notice.removed": "Se eliminó {name}",
      "notice.cleared": "Se borraron {n} ciudades",
      "notice.addError": "No se pudieron añadir ciudades: {message}",
      "notice.removeError": "No se pudo eliminar la ciudad: {message}",
      "notice.clearError": "No se pudieron borrar las ciudades: {message}",
      "notice.queryError": "Error en el pronóstico: {message}",
      "notice.dismiss": "Cerrar notificación",
      "notice.sep": ", ",
      "notice.detailSep": ": ",
      "state.loading": "Conectando con DSH Meteorología…",
      "state.offline": "No se puede conectar con el backend del plugin",
      "state.offlineHint": "Comprueba que el plugin esté activado y vuelve a intentarlo.",
      "state.retry": "Reintentar",
      "error.NOT_FOUND": "No se encontró la ciudad. Prueba con un nombre más completo o en inglés.",
      "error.INVALID_CITY": "El nombre de la ciudad no es válido.",
      "error.DATE_INVALID": "El formato de la fecha no es válido.",
      "error.DATE_OUT_OF_RANGE": "La fecha está fuera del rango: usa desde hoy hasta los próximos 7 días.",
      "error.NO_CITIES": "No hay ciudades que consultar.",
      "error.NO_DATA": "No hay pronóstico por horas para esa fecha. Prueba otro día o vuelve a intentarlo más tarde.",
      "error.NETWORK": "Error de conexión. Comprueba la red y vuelve a intentarlo.",
      "error.TIMEOUT": "La solicitud agotó el tiempo de espera. Inténtalo de nuevo en breve.",
      "error.UPSTREAM": "El servicio meteorológico no está disponible temporalmente. Inténtalo de nuevo en breve.",
      "error.RATE_LIMITED": "Demasiadas solicitudes. Inténtalo de nuevo en breve.",
      "error.LIMIT": "Se superó el límite. Elimina algunas ciudades y vuelve a intentarlo.",
      "error.BAD_JSON": "La solicitud no era válida. Vuelve a intentarlo.",
      "error.BAD_REQUEST": "Los parámetros de la solicitud no son válidos. Revísalos y vuelve a intentarlo.",
      "error.BODY_TOO_LARGE": "Se envió demasiado texto. Añade menos ciudades a la vez.",
      "error.CONFIRM_REQUIRED": "Se requiere confirmación antes de borrar.",
      "error.FORBIDDEN": "El origen de la solicitud no es compatible.",
      "error.ERROR": "El plugin encontró un error interno. Vuelve a intentarlo en breve.",
      "footer.source": "Tiempo: MET Norway (CC BY 4.0) · Geocodificación: ciudades locales de China / Open-Meteo",
      "footer.cache": "Resultados en caché durante 10 minutos",
      "footer.automation": "Herramientas de automatización: weather_forecast / weather_cities",
      "aria.panel": "Panel de DSH Meteorología",
      "aria.date": "Elegir fecha del pronóstico",
      "aria.cityInput": "Introducir varios nombres de ciudades",
      "aria.results": "Resultados del pronóstico",
      "aria.dismiss": "Cerrar notificación",
      "aria.remove": "Eliminar {name}",
      "aria.refresh": "Actualizar el pronóstico",
      "misc.unknownCity": "Ciudad desconocida",
      "misc.range": "—",
      "settings.language": "Idioma",
      "settings.timezone": "Zona horaria",
      "settings.languageHint": "Cambia el idioma de toda la interfaz de DSH.",
      "settings.timezoneHint": "Se usa para hoy y el rango de fechas; el pronóstico de cada ciudad sigue usando su fecha local.",
      "settings.saving": "Guardando…",
      "settings.savedTimezone": "Zona horaria ajustada a {zone}.",
      "settings.languageError": "No se pudo cambiar el idioma: {message}",
      "settings.timezoneError": "No se pudo guardar la zona horaria: {message}",
      "error.INVALID_OFFSET": "El desplazamiento de zona horaria no es válido."
    };

    const KO = {
      "panel.title": "DSH 기상청",
      "panel.subtitle": "국내외 도시 · 오늘부터 7일간 일별 예보",
      "panel.badge": "일괄",
      "date.label": "날짜",
      "date.rangeHint": "오늘부터 7일 후까지 (총 8일)",
      "date.today": "오늘",
      "date.tomorrow": "내일",
      "date.dayAfter": "모레",
      "city.title": "도시",
      "city.count": "{n}개 저장됨",
      "city.placeholder": "도시 이름을 입력하세요. 여러 개를 한 번에 붙여넣을 수 있습니다.\n예: 베이징, 상하이, London, New York",
      "city.add": "도시 추가",
      "city.adding": "확인 중…",
      "city.hint": "줄바꿈, 쉼표, 세미콜론으로 구분하세요. 동명 도시는 도시|국가 형식으로 입력하세요.",
      "city.empty": "아직 도시가 없습니다. 하나 이상 추가하면 한 번에 조회할 수 있습니다.",
      "city.remove": "{name} 삭제",
      "city.clear": "도시 비우기",
      "city.clearArmed": "한 번 더 눌러 비우기",
      "city.clearCancel": "취소",
      "city.listLabel": "저장된 도시",
      "query.run": "날씨 조회",
      "query.running": "조회 중…",
      "query.refresh": "새로고침",
      "query.hint": "저장된 모든 도시를 한 번에 조회합니다",
      "result.title": "{date} 예보",
      "result.count": "{n}개 도시",
      "result.loading": "날씨 예보를 불러오는 중…",
      "result.empty": "날짜를 선택해 예보를 확인하세요",
      "result.emptyHint": "도시를 추가하면 각 도시의 날씨 카드가 여기에 표시됩니다.",
      "result.failed": "조회 실패",
      "result.retry": "다시 시도",
      "result.todayPartial": "오늘 남은 시간 예보",
      "result.cached": "캐시됨",
      "result.coverage": "적용 시간 {from}–{to}",
      "result.noCities": "조회할 도시가 없습니다",
      "result.noCitiesHint": "도시 패널에서 도시를 추가하거나 weather_forecast 도구에 도시를 직접 전달하세요.",
      "result.partialFail": "{n}개 도시 조회 실패",
      "result.updated": "{time} 업데이트",
      "metric.high": "최고",
      "metric.low": "최저",
      "metric.precip": "강수량",
      "metric.wind": "최대 풍속",
      "metric.humidity": "습도",
      "metric.cloud": "운량",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "맑음",
      "cond.fair": "대체로 맑음",
      "cond.partly-cloudy": "구름 조금",
      "cond.cloudy": "흐림",
      "cond.fog": "안개",
      "cond.rain": "비",
      "cond.heavy-rain": "폭우",
      "cond.shower": "소나기",
      "cond.sleet": "진눈깨비",
      "cond.snow": "눈",
      "cond.thunder": "뇌우",
      "cond.unknown": "알 수 없음",
      "notice.added": "{n}개 도시 추가됨",
      "notice.existing": "{n}개 중복 도시 건너뜀",
      "notice.failed": "{n}개 도시를 찾지 못함",
      "notice.removed": "{name} 삭제됨",
      "notice.cleared": "{n}개 도시 비움",
      "notice.addError": "도시 추가 실패: {message}",
      "notice.removeError": "도시 삭제 실패: {message}",
      "notice.clearError": "도시 비우기 실패: {message}",
      "notice.queryError": "예보 조회 실패: {message}",
      "notice.dismiss": "알림 닫기",
      "notice.sep": ", ",
      "notice.detailSep": ": ",
      "state.loading": "DSH 기상청에 연결하는 중…",
      "state.offline": "플러그인 백엔드에 연결할 수 없습니다",
      "state.offlineHint": "플러그인이 활성화되어 있는지 확인한 후 다시 시도하세요.",
      "state.retry": "다시 시도",
      "error.NOT_FOUND": "도시를 찾지 못했습니다. 더 정확한 이름이나 영문 이름을 사용해 보세요.",
      "error.INVALID_CITY": "도시 이름이 올바르지 않습니다.",
      "error.DATE_INVALID": "날짜 형식이 올바르지 않습니다.",
      "error.DATE_OUT_OF_RANGE": "날짜가 범위를 벗어났습니다. 오늘부터 7일 이내로 선택하세요.",
      "error.NO_CITIES": "조회할 도시가 없습니다.",
      "error.NO_DATA": "해당 날짜의 시간별 예보가 없습니다. 다른 날짜를 선택하거나 나중에 다시 시도하세요.",
      "error.NETWORK": "네트워크 연결에 실패했습니다. 네트워크를 확인한 후 다시 시도하세요.",
      "error.TIMEOUT": "요청 시간이 초과되었습니다. 잠시 후 다시 시도하세요.",
      "error.UPSTREAM": "날씨 서비스를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하세요.",
      "error.RATE_LIMITED": "요청이 너무 많습니다. 잠시 후 다시 시도하세요.",
      "error.LIMIT": "한도를 초과했습니다. 도시 수를 줄인 후 다시 시도하세요.",
      "error.BAD_JSON": "요청 형식이 올바르지 않습니다. 다시 시도하세요.",
      "error.BAD_REQUEST": "요청 매개변수가 올바르지 않습니다. 확인 후 다시 시도하세요.",
      "error.BODY_TOO_LARGE": "한 번에 너무 많은 내용을 제출했습니다. 도시 수를 줄이세요.",
      "error.CONFIRM_REQUIRED": "비우려면 확인이 필요합니다.",
      "error.FORBIDDEN": "요청 출처가 지원되지 않습니다.",
      "error.ERROR": "플러그인 내부 오류입니다. 잠시 후 다시 시도하세요.",
      "footer.source": "날씨: MET Norway (CC BY 4.0) · 지오코딩: 중국 도시 데이터베이스 / Open-Meteo",
      "footer.cache": "결과 10분 캐시",
      "footer.automation": "자동화 도구: weather_forecast / weather_cities",
      "aria.panel": "DSH 기상청 패널",
      "aria.date": "예보 날짜 선택",
      "aria.cityInput": "여러 도시 이름 입력",
      "aria.results": "날씨 예보 결과",
      "aria.dismiss": "알림 닫기",
      "aria.remove": "{name} 삭제",
      "aria.refresh": "예보 새로고침",
      "misc.unknownCity": "알 수 없는 도시",
      "misc.range": "—",
      "settings.language": "언어",
      "settings.timezone": "시간대",
      "settings.languageHint": "DSH 전체 인터페이스의 언어를 변경합니다.",
      "settings.timezoneHint": "오늘과 날짜 범위를 계산하는 데 사용됩니다. 각 도시의 예보는 해당 도시의 현지 날짜를 사용합니다.",
      "settings.saving": "저장 중…",
      "settings.savedTimezone": "시간대가 {zone}로 설정되었습니다.",
      "settings.languageError": "언어를 변경하지 못했습니다: {message}",
      "settings.timezoneError": "시간대를 저장하지 못했습니다: {message}",
      "error.INVALID_OFFSET": "시간대 오프셋이 올바르지 않습니다."
    };

    const FR = {
      "panel.title": "Météo DSH",
      "panel.subtitle": "Villes de Chine et du monde · prévisions quotidiennes sur 7 jours",
      "panel.badge": "Lot",
      "date.label": "Date",
      "date.rangeHint": "D'aujourd'hui à J+7 (8 jours calendaires)",
      "date.today": "Aujourd'hui",
      "date.tomorrow": "Demain",
      "date.dayAfter": "Après-demain",
      "city.title": "Villes",
      "city.count": "{n} enregistrées",
      "city.placeholder": "Saisissez des noms de villes ; vous pouvez en coller plusieurs.\nEx. : Pékin, Shanghai, London, New York",
      "city.add": "Ajouter des villes",
      "city.adding": "Résolution…",
      "city.hint": "Séparez par des retours à la ligne, des virgules ou des points-virgules ; utilisez Ville|Pays pour les noms ambigus",
      "city.empty": "Aucune ville pour l'instant. Ajoutez-en une ou plusieurs pour les interroger ensemble.",
      "city.remove": "Supprimer {name}",
      "city.clear": "Effacer les villes",
      "city.clearArmed": "Cliquez encore pour effacer",
      "city.clearCancel": "Annuler",
      "city.listLabel": "Villes enregistrées",
      "query.run": "Voir les prévisions",
      "query.running": "Interrogation…",
      "query.refresh": "Actualiser",
      "query.hint": "Interroge toutes les villes enregistrées en une fois",
      "result.title": "Prévisions du {date}",
      "result.count": "{n} villes",
      "result.loading": "Récupération des prévisions…",
      "result.empty": "Choisissez une date pour voir les prévisions",
      "result.emptyHint": "Une fois des villes ajoutées, chacune aura sa carte météo ici.",
      "result.failed": "Échec de la requête",
      "result.retry": "Réessayer",
      "result.todayPartial": "Heures restantes aujourd'hui",
      "result.cached": "En cache",
      "result.coverage": "Couvre {from}–{to}",
      "result.noCities": "Aucune ville à interroger",
      "result.noCitiesHint": "Ajoutez des villes dans le panneau Villes ou passez-les directement à l'outil weather_forecast.",
      "result.partialFail": "{n} villes en échec",
      "result.updated": "Mis à jour à {time}",
      "metric.high": "Max.",
      "metric.low": "Min.",
      "metric.precip": "Précipitations",
      "metric.wind": "Vent max.",
      "metric.humidity": "Humidité",
      "metric.cloud": "Couverture nuageuse",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "Dégagé",
      "cond.fair": "Peu nuageux",
      "cond.partly-cloudy": "Partiellement nuageux",
      "cond.cloudy": "Nuageux",
      "cond.fog": "Brouillard",
      "cond.rain": "Pluie",
      "cond.heavy-rain": "Forte pluie",
      "cond.shower": "Averses",
      "cond.sleet": "Neige fondue",
      "cond.snow": "Neige",
      "cond.thunder": "Orages",
      "cond.unknown": "Inconnu",
      "notice.added": "{n} villes ajoutées",
      "notice.existing": "{n} villes en double ignorées",
      "notice.failed": "{n} villes introuvables",
      "notice.removed": "{name} supprimée",
      "notice.cleared": "{n} villes effacées",
      "notice.addError": "Impossible d'ajouter des villes : {message}",
      "notice.removeError": "Impossible de supprimer la ville : {message}",
      "notice.clearError": "Impossible d’effacer les villes : {message}",
      "notice.queryError": "Échec des prévisions : {message}",
      "notice.dismiss": "Fermer la notification",
      "notice.sep": ", ",
      "notice.detailSep": " : ",
      "state.loading": "Connexion à Météo DSH…",
      "state.offline": "Impossible de joindre le backend du plugin",
      "state.offlineHint": "Vérifiez que le plugin est activé, puis réessayez.",
      "state.retry": "Réessayer",
      "error.NOT_FOUND": "Ville introuvable. Essayez un nom plus complet ou le nom anglais.",
      "error.INVALID_CITY": "Le nom de la ville n'est pas valide.",
      "error.DATE_INVALID": "Le format de la date n'est pas valide.",
      "error.DATE_OUT_OF_RANGE": "Cette date est hors plage : utilisez aujourd'hui à J+7.",
      "error.NO_CITIES": "Aucune ville à interroger.",
      "error.NO_DATA": "Aucune prévision horaire pour cette date. Essayez un autre jour ou réessayez plus tard.",
      "error.NETWORK": "Échec de la connexion réseau. Vérifiez le réseau et réessayez.",
      "error.TIMEOUT": "La requête a expiré. Réessayez dans un instant.",
      "error.UPSTREAM": "Le service météo est temporairement indisponible. Réessayez dans un instant.",
      "error.RATE_LIMITED": "Trop de requêtes. Réessayez dans un instant.",
      "error.LIMIT": "La limite est dépassée. Retirez des villes et réessayez.",
      "error.BAD_JSON": "La requête est mal formée. Réessayez.",
      "error.BAD_REQUEST": "Les paramètres de la requête ne sont pas valides. Vérifiez-les et réessayez.",
      "error.BODY_TOO_LARGE": "Trop de texte envoyé. Ajoutez moins de villes à la fois.",
      "error.CONFIRM_REQUIRED": "Une confirmation est requise avant d'effacer.",
      "error.FORBIDDEN": "L'origine de la requête n'est pas prise en charge.",
      "error.ERROR": "Le plugin a rencontré une erreur interne. Réessayez dans un instant.",
      "footer.source": "Météo : MET Norway (CC BY 4.0) · Géocodage : villes chinoises locales / Open-Meteo",
      "footer.cache": "Résultats en cache pendant 10 minutes",
      "footer.automation": "Outils d'automatisation : weather_forecast / weather_cities",
      "aria.panel": "Panneau Météo DSH",
      "aria.date": "Choisir la date des prévisions",
      "aria.cityInput": "Saisir plusieurs noms de villes",
      "aria.results": "Résultats des prévisions",
      "aria.dismiss": "Fermer la notification",
      "aria.remove": "Supprimer {name}",
      "aria.refresh": "Actualiser les prévisions",
      "misc.unknownCity": "Ville inconnue",
      "misc.range": "—",
      "settings.language": "Langue",
      "settings.timezone": "Fuseau horaire",
      "settings.languageHint": "Change la langue de toute l'interface DSH.",
      "settings.timezoneHint": "Sert à calculer aujourd'hui et la plage de dates ; les prévisions de chaque ville restent à leur date locale.",
      "settings.saving": "Enregistrement…",
      "settings.savedTimezone": "Fuseau horaire réglé sur {zone}.",
      "settings.languageError": "Impossible de changer la langue : {message}",
      "settings.timezoneError": "Impossible d'enregistrer le fuseau horaire : {message}",
      "error.INVALID_OFFSET": "Le décalage horaire n'est pas valide."
    };

    const DE = {
      "panel.title": "DSH Wetterdienst",
      "panel.subtitle": "Städte in China und weltweit · Tagesvorhersage für 7 Tage",
      "panel.badge": "Stapel",
      "date.label": "Datum",
      "date.rangeHint": "Heute bis 7 Tage voraus (8 Kalendertage)",
      "date.today": "Heute",
      "date.tomorrow": "Morgen",
      "date.dayAfter": "Übermorgen",
      "city.title": "Städte",
      "city.count": "{n} gespeichert",
      "city.placeholder": "Städtenamen eingeben; mehrere auf einmal einfügen\nz. B.: Peking, Shanghai, London, New York",
      "city.add": "Städte hinzufügen",
      "city.adding": "Wird aufgelöst…",
      "city.hint": "Mit Zeilenumbrüchen, Kommas oder Semikolons trennen; bei mehrdeutigen Namen Stadt|Land verwenden",
      "city.empty": "Noch keine Städte. Füge eine oder mehrere hinzu, um sie gemeinsam abzufragen.",
      "city.remove": "{name} entfernen",
      "city.clear": "Städte löschen",
      "city.clearArmed": "Zum Löschen erneut klicken",
      "city.clearCancel": "Abbrechen",
      "city.listLabel": "Gespeicherte Städte",
      "query.run": "Vorhersage abrufen",
      "query.running": "Abfrage läuft…",
      "query.refresh": "Aktualisieren",
      "query.hint": "Fragt alle gespeicherten Städte auf einmal ab",
      "result.title": "Vorhersage für {date}",
      "result.count": "{n} Städte",
      "result.loading": "Vorhersage wird abgerufen…",
      "result.empty": "Wähle ein Datum, um die Vorhersage zu sehen",
      "result.emptyHint": "Nach dem Hinzufügen von Städten erscheint hier für jede eine Wetterkarte.",
      "result.failed": "Abfrage fehlgeschlagen",
      "result.retry": "Erneut versuchen",
      "result.todayPartial": "Restliche Stunden von heute",
      "result.cached": "Zwischengespeichert",
      "result.coverage": "Abdeckung {from}–{to}",
      "result.noCities": "Noch keine Städte zum Abfragen",
      "result.noCitiesHint": "Füge Städte im Bereich Städte hinzu oder übergib sie direkt an das Tool weather_forecast.",
      "result.partialFail": "{n} Städte fehlgeschlagen",
      "result.updated": "Aktualisiert um {time}",
      "metric.high": "Höchst.",
      "metric.low": "Tiefst.",
      "metric.precip": "Niederschlag",
      "metric.wind": "Max. Wind",
      "metric.humidity": "Luftfeuchtigkeit",
      "metric.cloud": "Bewölkung",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "Klar",
      "cond.fair": "Heiter",
      "cond.partly-cloudy": "Teilweise bewölkt",
      "cond.cloudy": "Bewölkt",
      "cond.fog": "Nebel",
      "cond.rain": "Regen",
      "cond.heavy-rain": "Starkregen",
      "cond.shower": "Schauer",
      "cond.sleet": "Schneeregen",
      "cond.snow": "Schnee",
      "cond.thunder": "Gewitter",
      "cond.unknown": "Unbekannt",
      "notice.added": "{n} Städte hinzugefügt",
      "notice.existing": "{n} doppelte Städte übersprungen",
      "notice.failed": "{n} Städte nicht gefunden",
      "notice.removed": "{name} entfernt",
      "notice.cleared": "{n} Städte gelöscht",
      "notice.addError": "Städte konnten nicht hinzugefügt werden: {message}",
      "notice.removeError": "Stadt konnte nicht entfernt werden: {message}",
      "notice.clearError": "Städte konnten nicht gelöscht werden: {message}",
      "notice.queryError": "Vorhersage fehlgeschlagen: {message}",
      "notice.dismiss": "Benachrichtigung schließen",
      "notice.sep": ", ",
      "notice.detailSep": ": ",
      "state.loading": "Verbindung zu DSH Wetterdienst…",
      "state.offline": "Plugin-Backend nicht erreichbar",
      "state.offlineHint": "Prüfe, ob das Plugin aktiviert ist, und versuche es erneut.",
      "state.retry": "Erneut versuchen",
      "error.NOT_FOUND": "Stadt nicht gefunden. Versuche einen vollständigeren oder englischen Namen.",
      "error.INVALID_CITY": "Der Städtename ist ungültig.",
      "error.DATE_INVALID": "Das Datumsformat ist ungültig.",
      "error.DATE_OUT_OF_RANGE": "Dieses Datum liegt außerhalb des Bereichs: heute bis 7 Tage voraus.",
      "error.NO_CITIES": "Es gibt keine Städte zum Abfragen.",
      "error.NO_DATA": "Für dieses Datum ist keine stündliche Vorhersage verfügbar. Wähle einen anderen Tag oder versuche es später erneut.",
      "error.NETWORK": "Netzwerkverbindung fehlgeschlagen. Prüfe die Verbindung und versuche es erneut.",
      "error.TIMEOUT": "Die Anfrage ist abgelaufen. Versuche es gleich noch einmal.",
      "error.UPSTREAM": "Der Wetterdienst ist vorübergehend nicht verfügbar. Versuche es gleich noch einmal.",
      "error.RATE_LIMITED": "Zu viele Anfragen. Versuche es gleich noch einmal.",
      "error.LIMIT": "Das Limit wurde überschritten. Entferne einige Städte und versuche es erneut.",
      "error.BAD_JSON": "Die Anfrage war fehlerhaft. Versuche es erneut.",
      "error.BAD_REQUEST": "Die Anfrageparameter sind ungültig. Prüfe sie und versuche es erneut.",
      "error.BODY_TOO_LARGE": "Es wurde zu viel Text übermittelt. Füge weniger Städte auf einmal hinzu.",
      "error.CONFIRM_REQUIRED": "Vor dem Löschen ist eine Bestätigung erforderlich.",
      "error.FORBIDDEN": "Der Ursprung der Anfrage wird nicht unterstützt.",
      "error.ERROR": "Im Plugin ist ein interner Fehler aufgetreten. Versuche es gleich noch einmal.",
      "footer.source": "Wetter: MET Norway (CC BY 4.0) · Geokodierung: lokale China-Städte / Open-Meteo",
      "footer.cache": "Ergebnisse 10 Minuten zwischengespeichert",
      "footer.automation": "Automatisierungstools: weather_forecast / weather_cities",
      "aria.panel": "DSH Wetterdienst-Panel",
      "aria.date": "Vorhersagedatum wählen",
      "aria.cityInput": "Mehrere Städtenamen eingeben",
      "aria.results": "Wettervorhersage-Ergebnisse",
      "aria.dismiss": "Benachrichtigung schließen",
      "aria.remove": "{name} entfernen",
      "aria.refresh": "Vorhersage aktualisieren",
      "misc.unknownCity": "Unbekannte Stadt",
      "misc.range": "—",
      "settings.language": "Sprache",
      "settings.timezone": "Zeitzone",
      "settings.languageHint": "Ändert die Sprache der gesamten DSH-Oberfläche.",
      "settings.timezoneHint": "Wird für heute und den Datumsbereich verwendet; die Vorhersage jeder Stadt verwendet weiterhin ihr lokales Datum.",
      "settings.saving": "Wird gespeichert…",
      "settings.savedTimezone": "Zeitzone auf {zone} gesetzt.",
      "settings.languageError": "Sprache konnte nicht geändert werden: {message}",
      "settings.timezoneError": "Zeitzone konnte nicht gespeichert werden: {message}",
      "error.INVALID_OFFSET": "Der Zeitzonen-Offset ist ungültig."
    };

    const MS = {
      "panel.title": "Biro Cuaca DSH",
      "panel.subtitle": "Bandar di China dan luar negara · ramalan harian 7 hari",
      "panel.badge": "Pukal",
      "date.label": "Tarikh",
      "date.rangeHint": "Hari ini hingga 7 hari ke hadapan (8 hari kalendar)",
      "date.today": "Hari ini",
      "date.tomorrow": "Esok",
      "date.dayAfter": "Lusa",
      "city.title": "Bandar",
      "city.count": "{n} disimpan",
      "city.placeholder": "Masukkan nama bandar; boleh tampal beberapa sekali gus\nContoh: Beijing, Shanghai, London, New York",
      "city.add": "Tambah bandar",
      "city.adding": "Menyelesaikan…",
      "city.hint": "Pisahkan dengan baris baharu, koma atau titik bertindih; guna Bandar|Negara untuk nama samar",
      "city.empty": "Belum ada bandar. Tambah satu atau lebih untuk ditanya bersama.",
      "city.remove": "Buang {name}",
      "city.clear": "Kosongkan bandar",
      "city.clearArmed": "Klik sekali lagi untuk kosongkan",
      "city.clearCancel": "Batal",
      "city.listLabel": "Bandar disimpan",
      "query.run": "Dapatkan ramalan",
      "query.running": "Sedang mencari…",
      "query.refresh": "Muat semula",
      "query.hint": "Mencari semua bandar yang disimpan sekali gus",
      "result.title": "Ramalan untuk {date}",
      "result.count": "{n} bandar",
      "result.loading": "Mengambil ramalan…",
      "result.empty": "Pilih tarikh untuk melihat ramalan",
      "result.emptyHint": "Selepas menambah bandar, setiap satu akan mendapat kad cuaca di sini.",
      "result.failed": "Ramalan gagal",
      "result.retry": "Cuba lagi",
      "result.todayPartial": "Baki waktu hari ini",
      "result.cached": "Cache",
      "result.coverage": "Meliputi {from}–{to}",
      "result.noCities": "Belum ada bandar untuk dicari",
      "result.noCitiesHint": "Tambah bandar dalam panel Bandar, atau hantar bandar terus melalui alat weather_forecast.",
      "result.partialFail": "{n} bandar gagal",
      "result.updated": "Dikemas kini {time}",
      "metric.high": "Tertinggi",
      "metric.low": "Terendah",
      "metric.precip": "Kerpasan",
      "metric.wind": "Angin maks.",
      "metric.humidity": "Kelembapan",
      "metric.cloud": "Litupan awan",
      "unit.mm": "mm",
      "unit.kmh": "km/h",
      "unit.percent": "%",
      "cond.clear": "Cerah",
      "cond.fair": "Cerah berawan",
      "cond.partly-cloudy": "Sebahagian berawan",
      "cond.cloudy": "Mendung",
      "cond.fog": "Kabus",
      "cond.rain": "Hujan",
      "cond.heavy-rain": "Hujan lebat",
      "cond.shower": "Hujan renyai",
      "cond.sleet": "Hujan salji",
      "cond.snow": "Salji",
      "cond.thunder": "Ribut petir",
      "cond.unknown": "Tidak diketahui",
      "notice.added": "{n} bandar ditambah",
      "notice.existing": "{n} bandar pendua dilangkau",
      "notice.failed": "{n} bandar tidak ditemui",
      "notice.removed": "{name} dibuang",
      "notice.cleared": "{n} bandar dikosongkan",
      "notice.addError": "Gagal menambah bandar: {message}",
      "notice.removeError": "Gagal membuang bandar: {message}",
      "notice.clearError": "Gagal mengosongkan bandar: {message}",
      "notice.queryError": "Ramalan gagal: {message}",
      "notice.dismiss": "Tutup pemberitahuan",
      "notice.sep": ", ",
      "notice.detailSep": ": ",
      "state.loading": "Menyambung ke Biro Cuaca DSH…",
      "state.offline": "Tidak dapat menghubungi backend plugin",
      "state.offlineHint": "Pastikan plugin diaktifkan, kemudian cuba lagi.",
      "state.retry": "Cuba lagi",
      "error.NOT_FOUND": "Bandar tidak ditemui. Cuba nama yang lebih lengkap atau nama Inggeris.",
      "error.INVALID_CITY": "Nama bandar tidak sah.",
      "error.DATE_INVALID": "Format tarikh tidak sah.",
      "error.DATE_OUT_OF_RANGE": "Tarikh di luar julat: gunakan hari ini hingga 7 hari ke hadapan.",
      "error.NO_CITIES": "Tiada bandar untuk dicari.",
      "error.NO_DATA": "Tiada ramalan setiap jam untuk tarikh itu. Cuba hari lain atau cuba lagi kemudian.",
      "error.NETWORK": "Sambungan rangkaian gagal. Semak sambungan dan cuba lagi.",
      "error.TIMEOUT": "Permintaan tamat masa. Cuba lagi sebentar.",
      "error.UPSTREAM": "Perkhidmatan cuaca tidak tersedia buat sementara. Cuba lagi sebentar.",
      "error.RATE_LIMITED": "Terlalu banyak permintaan. Cuba lagi sebentar.",
      "error.LIMIT": "Had dilampaui. Buang beberapa bandar dan cuba lagi.",
      "error.BAD_JSON": "Permintaan tidak sah. Cuba lagi.",
      "error.BAD_REQUEST": "Parameter permintaan tidak sah. Semak dan cuba lagi.",
      "error.BODY_TOO_LARGE": "Terlalu banyak teks dihantar. Tambah lebih sedikit bandar sekali gus.",
      "error.CONFIRM_REQUIRED": "Pengesahan diperlukan sebelum mengosongkan.",
      "error.FORBIDDEN": "Asal permintaan tidak disokong.",
      "error.ERROR": "Plugin mengalami ralat dalaman. Cuba lagi sebentar.",
      "footer.source": "Cuaca: MET Norway (CC BY 4.0) · Geokod: pangkalan bandar China tempatan / Open-Meteo",
      "footer.cache": "Keputusan dicache selama 10 minit",
      "footer.automation": "Alat automasi: weather_forecast / weather_cities",
      "aria.panel": "Panel Biro Cuaca DSH",
      "aria.date": "Pilih tarikh ramalan",
      "aria.cityInput": "Masukkan beberapa nama bandar",
      "aria.results": "Keputusan ramalan cuaca",
      "aria.dismiss": "Tutup pemberitahuan",
      "aria.remove": "Buang {name}",
      "aria.refresh": "Muat semula ramalan",
      "misc.unknownCity": "Bandar tidak diketahui",
      "misc.range": "—",
      "settings.language": "Bahasa",
      "settings.timezone": "Zon waktu",
      "settings.languageHint": "Menukar bahasa seluruh antara muka DSH.",
      "settings.timezoneHint": "Digunakan untuk hari ini dan julat tarikh; ramalan setiap bandar masih menggunakan tarikh tempatannya.",
      "settings.saving": "Menyimpan…",
      "settings.savedTimezone": "Zon waktu ditetapkan kepada {zone}.",
      "settings.languageError": "Gagal menukar bahasa: {message}",
      "settings.timezoneError": "Gagal menyimpan zon waktu: {message}",
      "error.INVALID_OFFSET": "Ofset zon waktu tidak sah."
    };

    const CSS = `
.dw-page {
  box-sizing: border-box;
  height: 100%;
  overflow-y: auto;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.5;
}
.dw-page *, .dw-page *::before, .dw-page *::after { box-sizing: border-box; }
.dw-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: calc(22px + var(--dsh-frame-top-clearance, 0px)) 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.dw-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.dw-head-main { display: flex; align-items: center; gap: 13px; min-width: 0; }
.dw-mark {
  width: 43px; height: 43px; flex: 0 0 auto;
  display: grid; place-items: center;
  border-radius: 13px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-brand-primary);
}
.dw-title-row { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
.dw-title { margin: 0; font-size: 21px; font-weight: 650; letter-spacing: .2px; }
.dw-badge {
  display: inline-flex; align-items: center; height: 20px; padding: 0 8px;
  border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 500;
}
.dw-sub { margin-top: 1px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dw-notice {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 11px 13px; border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.dw-notice-ok { border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, var(--dsw-alias-border-l1)); }
.dw-notice-warn { border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 55%, var(--dsw-alias-border-l1)); }
.dw-notice-error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, var(--dsw-alias-border-l1)); }
.dw-notice-body { flex: 1 1 auto; min-width: 0; }
.dw-notice-title { font-weight: 600; }
.dw-notice-text { color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
.dw-notice-details { margin: 6px 0 0; padding-left: 18px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dw-notice-details li { margin: 2px 0; }
.dw-icon-btn {
  width: 28px; height: 28px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
  font-size: 18px; line-height: 1;
}
.dw-icon-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dw-settings {
  display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 22px;
  padding: 12px 16px; border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 13px; background: var(--dsw-alias-bg-layer-1);
}
.dw-setting { display: flex; flex-direction: column; gap: 5px; min-width: 150px; }
.dw-select {
  height: 31px; padding: 0 9px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; color-scheme: light dark;
}
.dw-select:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dw-settings-status { color: var(--dsw-alias-label-secondary); font-size: 11.5px; padding-bottom: 8px; }
.dw-settings-hint {
  flex-basis: 100%; color: var(--dsw-alias-label-secondary);
  font-size: 11px; line-height: 1.45;
}
.dw-toolbar {
  display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; flex-wrap: wrap;
  padding: 15px 17px; border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 13px; background: var(--dsw-alias-bg-layer-1);
}
.dw-toolbar-block { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.dw-label {
  font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
}
.dw-date-row { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
.dw-date-input {
  height: 31px; padding: 0 9px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; color-scheme: light dark;
}
.dw-date-hint { color: var(--dsw-alias-label-secondary); font-size: 11.5px; }
.dw-chips { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; max-width: 100%; scrollbar-width: thin; }
.dw-chip {
  flex: 0 0 auto; height: 27px; padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 11.5px; cursor: pointer; white-space: nowrap;
}
.dw-chip:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.dw-chip.is-active {
  background: var(--dsw-alias-brand-primary);
  border-color: transparent;
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dw-query-block { display: flex; align-items: center; gap: 10px; }
.dw-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 32px; padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; font-weight: 500; cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, opacity 120ms ease;
}
.dw-btn:hover:not(:disabled) { border-color: var(--dsw-alias-brand-primary); }
.dw-btn:disabled, .dw-btn.is-disabled { opacity: .5; cursor: default; }
.dw-btn.is-disabled:hover { border-color: var(--dsw-alias-border-l2); }
.dw-btn-primary.is-disabled:hover {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
}
.dw-btn-primary {
  background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
  border-color: transparent;
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dw-btn-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
}
.dw-btn-ghost { background: transparent; }
.dw-btn-danger { color: var(--dsw-alias-state-error-primary); }
.dw-btn:focus-visible, .dw-chip:focus-visible, .dw-icon-btn:focus-visible, .dw-textarea:focus-visible, .dw-date-input:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px;
}
.dw-columns {
  display: grid;
  grid-template-columns: minmax(262px, 322px) minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}
.dw-card {
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 13px;
  background: var(--dsw-alias-bg-layer-1);
}
.dw-side { display: flex; flex-direction: column; gap: 12px; }
.dw-manager { padding: 15px 15px 13px; display: flex; flex-direction: column; gap: 11px; }
.dw-section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.dw-section-title { margin: 0; font-size: 13px; font-weight: 650; }
.dw-count { color: var(--dsw-alias-label-secondary); font-size: 11.5px; white-space: nowrap; }
.dw-textarea {
  width: 100%; min-height: 72px; resize: vertical;
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; line-height: 1.55;
}
.dw-textarea::placeholder { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
.dw-hint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.45; }
.dw-city-list {
  list-style: none; margin: 0; padding: 0;
  display: flex; flex-direction: column; gap: 1px;
  max-height: 310px; overflow-y: auto;
}
.dw-city-row {
  display: flex; align-items: center; gap: 8px;
  min-height: 37px; padding: 4px 3px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.dw-city-row:last-child { border-bottom: 0; }
.dw-city-dot {
  width: 6px; height: 6px; flex: 0 0 auto; border-radius: 50%;
  background: var(--dsw-alias-brand-primary); opacity: .8;
}
.dw-city-main { flex: 1 1 auto; min-width: 0; }
.dw-city-name {
  font-size: 12.5px; font-weight: 550;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dw-city-meta {
  color: var(--dsw-alias-label-secondary); font-size: 10.5px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dw-city-remove {
  width: 24px; height: 24px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; border-radius: 6px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer; font-size: 15px;
}
.dw-city-remove:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-state-error-primary); }
.dw-city-actions { display: flex; gap: 5px; flex-wrap: wrap; }
.dw-empty {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 30px 24px; text-align: center;
  border: 1px dashed var(--dsw-alias-border-l2); border-radius: 13px;
  background: var(--dsw-alias-bg-layer-1);
}
.dw-empty-icon { color: var(--dsw-alias-label-secondary); opacity: .8; }
.dw-empty-title { font-weight: 600; }
.dw-empty-text { max-width: 390px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dw-results { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.dw-results-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.dw-results-title { margin: 0; font-size: 16px; font-weight: 650; letter-spacing: .1px; }
.dw-results-sub { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 11.5px; }
.dw-results-actions { display: flex; gap: 8px; align-items: center; }
.dw-weather-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(238px, 1fr)); gap: 11px;
}
.dw-weather {
  display: flex; flex-direction: column; gap: 12px;
  padding: 14px; min-height: 212px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 13px;
  background: var(--dsw-alias-bg-layer-1);
}
.dw-weather-head { display: flex; align-items: flex-start; gap: 10px; }
.dw-weather-city { flex: 1 1 auto; min-width: 0; }
.dw-weather-name {
  font-size: 14px; font-weight: 650;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dw-weather-meta {
  color: var(--dsw-alias-label-secondary); font-size: 10.5px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dw-badge-soft {
  flex: 0 0 auto; padding: 2px 7px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary); font-size: 10px;
}
.dw-weather-body { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; }
.dw-temp-row { display: flex; align-items: baseline; gap: 5px; min-width: 0; }
.dw-temp { font-size: 31px; line-height: 1; font-weight: 620; letter-spacing: -1.2px; }
.dw-temp-high { color: var(--dsw-alias-label-primary); }
.dw-temp-low { color: var(--dsw-alias-label-secondary); font-size: 21px; letter-spacing: -.5px; }
.dw-temp-sep { color: var(--dsw-alias-label-secondary); opacity: .55; }
.dw-temp-unit { font-size: 15px; font-weight: 500; letter-spacing: 0; margin-left: 1px; }
.dw-condition { color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 550; text-align: right; }
.dw-stats {
  display: grid; grid-template-columns: 1fr 1fr; gap: 7px 10px;
  padding-top: 11px; border-top: 1px solid var(--dsw-alias-border-l1);
}
.dw-stat { min-width: 0; }
.dw-stat-label { color: var(--dsw-alias-label-secondary); font-size: 10.5px; }
.dw-stat-value { margin-top: 1px; font-size: 12.5px; font-weight: 550; white-space: nowrap; }
.dw-weather-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  margin-top: auto; color: var(--dsw-alias-label-secondary); font-size: 10px;
}
.dw-error-card { gap: 10px; }
.dw-error-title { color: var(--dsw-alias-state-error-primary); font-weight: 600; }
.dw-error-text { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dw-inline-warn {
  padding: 8px 11px; border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 50%, var(--dsw-alias-border-l1));
  color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary)); font-size: 12px;
}
.dw-skeleton { overflow: hidden; }
.dw-skeleton-line {
  height: 11px; border-radius: 5px;
  background: var(--dsw-alias-bg-layer-2);
  animation: dw-pulse 1.4s ease-in-out infinite;
}
.dw-skeleton-line.is-title { width: 55%; height: 14px; }
.dw-skeleton-line.is-temp { width: 45%; height: 30px; }
.dw-skeleton-line.is-short { width: 72%; }
.dw-foot {
  display: flex; flex-wrap: wrap; gap: 6px 18px;
  color: var(--dsw-alias-label-secondary); font-size: 10.5px;
  padding-top: 2px;
}
.dw-foot-item { display: inline-flex; align-items: center; gap: 5px; }
.dw-offline {
  min-height: 240px; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 9px; text-align: center; padding: 24px;
}
.dw-offline-title { font-weight: 600; }
.dw-offline-text { color: var(--dsw-alias-label-secondary); font-size: 12px; max-width: 380px; }
.dw-spinner {
  width: 17px; height: 17px; border-radius: 50%;
  border: 2px solid var(--dsw-alias-border-l2); border-top-color: var(--dsw-alias-brand-primary);
  animation: dw-spin .8s linear infinite;
}
.dw-glyph { flex: 0 0 auto; display: block; }
@keyframes dw-pulse { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
@keyframes dw-spin { to { transform: rotate(360deg); } }
@media (max-width: 880px) {
  .dw-inner { padding: calc(18px + var(--dsh-frame-top-clearance, 0px)) 18px 38px; }
  .dw-columns { grid-template-columns: 1fr; }
  .dw-city-list { max-height: 220px; }
}
@media (max-width: 560px) {
  .dw-inner { padding-left: 13px; padding-right: 13px; }
  .dw-head { align-items: flex-start; }
  .dw-title { font-size: 19px; }
  .dw-toolbar { align-items: stretch; }
  .dw-setting { flex: 1 1 140px; min-width: 0; }
  .dw-query-block { justify-content: flex-end; }
  .dw-weather-grid { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .dw-skeleton-line, .dw-spinner { animation: none; }
}
`;

    function interpolate(template, vars) {
      if (typeof template !== 'string') return '';
      if (!vars) return template;
      return template.replace(/\{(\w+)\}/g, (match, key) => (vars[key] === undefined ? match : String(vars[key])));
    }

    function addDays(date, offset) {
      const [year, month, day] = date.split('-').map(Number);
      const value = new Date(Date.UTC(year, month - 1, day + offset));
      return value.toISOString().slice(0, 10);
    }

    function intlLocaleFor(language) {
      const tag = String(language || '').trim().toLowerCase();
      if (tag.startsWith('zh')) {
        return /(?:^|[-_])(tw|hk|mo|hant)(?:$|[-_])/.test(tag) ? 'zh-TW' : 'zh-CN';
      }
      const primary = tag.split(/[-_]/)[0];
      const locales = {
        en: 'en-US',
        es: 'es-ES',
        ko: 'ko-KR',
        fr: 'fr-FR',
        de: 'de-DE',
        ms: 'ms-MY',
      };
      return locales[primary] || 'en-US';
    }

    const SUPPORTED_LANGUAGES = [
      { id: 'zh', label: '简体中文' },
      { id: 'zh-TW', label: '繁體中文' },
      { id: 'en', label: 'English' },
      { id: 'es', label: 'Español' },
      { id: 'ko', label: '한국어' },
      { id: 'fr', label: 'Français' },
      { id: 'de', label: 'Deutsch' },
      { id: 'ms', label: 'Bahasa Melayu' },
    ];

    const UTC_OFFSET_OPTIONS = [
      -720, -660, -600, -570, -540, -480, -420, -360, -300, -240, -210, -180,
      -120, -60, 0, 60, 120, 180, 210, 240, 270, 300, 330, 345, 360, 390,
      420, 480, 525, 540, 570, 600, 630, 660, 720, 765, 780, 825, 840,
    ];

    function supportedLanguageId(language) {
      const tag = String(language || '').trim().toLowerCase();
      if (tag.startsWith('zh')) {
        return /(?:^|[-_])(tw|hk|mo|hant)(?:$|[-_])/.test(tag) ? 'zh-TW' : 'zh';
      }
      const primary = tag.split(/[-_]/)[0];
      return SUPPORTED_LANGUAGES.some((entry) => entry.id === primary) ? primary : 'en';
    }

    function formatUtcOffset(minutes) {
      const value = Number(minutes) || 0;
      const sign = value < 0 ? '-' : '+';
      const absolute = Math.abs(value);
      const hours = Math.floor(absolute / 60);
      const rest = absolute % 60;
      return `UTC${sign}${hours}${rest ? `:${String(rest).padStart(2, '0')}` : ''}`;
    }

    function timezoneOptions(current) {
      const values = [...UTC_OFFSET_OPTIONS];
      if (Number.isInteger(current) && !values.includes(current)) values.push(current);
      return values
        .sort((a, b) => a - b)
        .map((value) => ({ value, label: formatUtcOffset(value) }));
    }

    function dateValue(date) {
      const [year, month, day] = date.split('-').map(Number);
      return new Date(year, month - 1, day, 12, 0, 0);
    }

    function formatDate(date, locale, options) {
      try {
        return new Intl.DateTimeFormat(locale, options).format(dateValue(date));
      } catch {
        return date;
      }
    }

    function formatClock(iso, locale, offsetMinutes) {
      try {
        const date = new Date(iso);
        if (Number.isFinite(Number(offsetMinutes))) {
          const shifted = new Date(date.getTime() + Number(offsetMinutes) * 60_000);
          return new Intl.DateTimeFormat(locale, {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'UTC',
          }).format(shifted);
        }
        return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(date);
      } catch {
        return '';
      }
    }

    function degree(value) {
      return value === null || value === undefined ? '—' : String(Math.round(Number(value)));
    }

    function fixed1(value) {
      return value === null || value === undefined ? '—' : Number(value).toFixed(1).replace(/\.0$/, '');
    }

    function localizeError(t, code, fallback) {
      const key = 'error.' + String(code || 'ERROR');
      const value = t(key);
      if (value && value !== key) return value;
      return fallback || t('error.ERROR');
    }

    async function request(path, options = {}) {
      let response;
      try {
        response = await fetch(API + path, {
          method: options.method || 'GET',
          headers: options.body ? { 'content-type': 'application/json' } : undefined,
          body: options.body ? JSON.stringify(options.body) : undefined,
        });
      } catch (failure) {
        const error = new Error(String((failure && failure.message) || failure));
        error.code = 'NETWORK';
        throw error;
      }
      let payload = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }
      if (!response.ok || (payload.ok === false && !Array.isArray(payload.results) && !Array.isArray(payload.failed))) {
        const error = new Error(payload.error || `HTTP ${response.status}`);
        error.code = payload.code || 'ERROR';
        throw error;
      }
      return payload;
    }

    function cityMeta(city) {
      if (!city) return '';
      const parts = [];
      if (city.name && city.name !== city.label && city.name !== city.query) parts.push(city.name);
      if (city.admin1 && city.admin1 !== city.label && city.admin1 !== city.name) parts.push(city.admin1);
      if (city.country) parts.push(city.country);
      if (!parts.length && city.timezone) parts.push(city.timezone);
      return parts.join(' · ');
    }

    function cloudPath(fill, opacity, key = 'cloud') {
      return h('path', {
        key,
        d: 'M18 45c-4.4 0-8-3.6-8-8s3.6-8 8-8c.6 0 1.1 0 1.6.1C21.4 22.5 27.6 18 34.8 18 43.2 18 50 24.8 50 33.2c0 .2 0 .4 0 .6 3.2.7 5.6 3.6 5.6 7 0 4-3.2 7.2-7.2 7.2H18z',
        fill,
        opacity,
      });
    }

    function rainLines(color, count) {
      const xs = count >= 4 ? [18, 27, 36, 45] : [21, 32, 43];
      return xs.map((x, index) => h('line', {
        key: `rain-${index}`,
        x1: x,
        y1: 50,
        x2: x - 4,
        y2: 58,
        stroke: color,
        strokeWidth: 3.2,
        strokeLinecap: 'round',
      }));
    }

    function snowDots(color, count) {
      const xs = count >= 4 ? [19, 28, 37, 46] : [22, 33, 44];
      return xs.map((x, index) => h('circle', {
        key: `snow-${index}`,
        cx: x,
        cy: index % 2 === 0 ? 53 : 58,
        r: 2.4,
        fill: color,
      }));
    }

    function WeatherGlyph({ condition = 'unknown', size = 44 }) {
      const sunColor = '#f0b64a';
      const cloudColor = '#9aa9bb';
      const darkCloud = '#7d8ea3';
      const rainColor = '#4f93c6';
      const snowColor = 'var(--dsw-alias-label-secondary)';
      const boltColor = '#f2c14e';
      const sunRays = h('g', { stroke: sunColor, strokeWidth: 2.6, strokeLinecap: 'round' }, [
        h('line', { key: 'r1', x1: 32, y1: 5, x2: 32, y2: 11 }),
        h('line', { key: 'r2', x1: 32, y1: 37, x2: 32, y2: 43 }),
        h('line', { key: 'r3', x1: 5, y1: 24, x2: 11, y2: 24 }),
        h('line', { key: 'r4', x1: 53, y1: 24, x2: 59, y2: 24 }),
        h('line', { key: 'r5', x1: 13, y1: 5, x2: 17, y2: 9 }),
        h('line', { key: 'r6', x1: 47, y1: 39, x2: 51, y2: 43 }),
        h('line', { key: 'r7', x1: 51, y1: 5, x2: 47, y2: 9 }),
        h('line', { key: 'r8', x1: 17, y1: 39, x2: 13, y2: 43 }),
      ]);
      const sun = h('g', null, h('circle', { cx: 32, cy: 24, r: 11, fill: sunColor }), sunRays);
      let content;

      if (condition === 'clear') {
        content = sun;
      } else if (condition === 'fair' || condition === 'partly-cloudy') {
        content = h('g', null, [
          h('circle', { key: 'sun', cx: 42, cy: 20, r: 9, fill: sunColor }),
          h('g', { key: 'rays', stroke: sunColor, strokeWidth: 2.2, strokeLinecap: 'round' }, [
            h('line', { key: 'a', x1: 42, y1: 5, x2: 42, y2: 9 }),
            h('line', { key: 'b', x1: 56, y1: 20, x2: 60, y2: 20 }),
            h('line', { key: 'c', x1: 52, y1: 10, x2: 55, y2: 7 }),
          ]),
          cloudPath(condition === 'fair' ? '#b9c4d1' : cloudColor, 1),
        ]);
      } else if (condition === 'cloudy') {
        content = h('g', null, [
          h('path', {
            key: 'back',
            d: 'M22 38c-3.3 0-6-2.7-6-6s2.7-6 6-6c.4 0 .8 0 1.2.1C25 21.2 29.7 18 35 18c6.2 0 11.3 5 11.3 11.2 0 .2 0 .4 0 .6 2.6.6 4.5 2.9 4.5 5.6 0 3.2-2.6 5.8-5.8 5.8H22z',
            fill: darkCloud,
            opacity: .55,
          }),
          cloudPath(cloudColor, 1),
        ]);
      } else if (condition === 'rain' || condition === 'heavy-rain' || condition === 'shower') {
        content = h('g', null, [
          cloudPath(condition === 'heavy-rain' ? darkCloud : cloudColor, 1),
          ...rainLines(rainColor, condition === 'heavy-rain' ? 4 : 3),
        ]);
      } else if (condition === 'thunder') {
        content = h('g', null, [
          cloudPath(darkCloud, 1),
          ...rainLines(rainColor, 2),
          h('path', {
            d: 'M33 44 25 57h6l-2 7 11-13h-6l3-7z',
            fill: boltColor,
            stroke: 'var(--dsw-alias-bg-layer-1)',
            strokeWidth: 1.4,
            strokeLinejoin: 'round',
          }),
        ]);
      } else if (condition === 'snow') {
        content = h('g', null, [cloudPath(cloudColor, 1), ...snowDots(snowColor, 3)]);
      } else if (condition === 'sleet') {
        content = h('g', null, [cloudPath(cloudColor, 1), ...rainLines(rainColor, 2), ...snowDots(snowColor, 1)]);
      } else if (condition === 'fog') {
        content = h('g', null, [
          cloudPath('var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))', 1),
          h('g', { stroke: 'var(--dsw-alias-label-secondary)', strokeWidth: 3.2, strokeLinecap: 'round' }, [
            h('line', { key: 'f1', x1: 17, y1: 51, x2: 47, y2: 51 }),
            h('line', { key: 'f2', x1: 21, y1: 57, x2: 51, y2: 57 }),
            h('line', { key: 'f3', x1: 15, y1: 63, x2: 40, y2: 63 }),
          ]),
        ]);
      } else {
        content = cloudPath(cloudColor, 1);
      }

      return h(
        'svg',
        {
          className: 'dw-glyph',
          viewBox: '0 0 64 64',
          width: size,
          height: size,
          'aria-hidden': 'true',
          focusable: 'false',
        },
        content,
      );
    }

    function PanelIcon({ size, active }) {
      const edge = typeof size === 'number' ? size : 20;
      return h(
        'svg',
        {
          viewBox: '0 0 36 36',
          width: edge,
          height: edge,
          'aria-hidden': 'true',
          focusable: 'false',
          style: { display: 'block', opacity: active ? 1 : 0.82 },
        },
        h('circle', { cx: 12.5, cy: 12.5, r: 5.2, fill: 'currentColor' }),
        h('g', { stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }, [
          h('line', { key: 'a', x1: 12.5, y1: 2.5, x2: 12.5, y2: 5.5 }),
          h('line', { key: 'b', x1: 12.5, y1: 19.5, x2: 12.5, y2: 22.5 }),
          h('line', { key: 'c', x1: 2.5, y1: 12.5, x2: 5.5, y2: 12.5 }),
          h('line', { key: 'd', x1: 19.5, y1: 12.5, x2: 22.5, y2: 12.5 }),
        ]),
        h('path', {
          d: 'M11 28h15.2a5.8 5.8 0 0 0 .8-11.5A9.4 9.4 0 0 0 8.2 20 5.6 5.6 0 0 0 11 28z',
          fill: 'currentColor',
        }),
      );
    }

    function Stat({ label, value }) {
      return h(
        'div',
        { className: 'dw-stat' },
        h('div', { className: 'dw-stat-label' }, label),
        h('div', { className: 'dw-stat-value' }, value),
      );
    }

    function ForecastCard({ item, t, tr, intlLocale, onRetry }) {
      const city = item.city;
      const name = city ? city.label : item.input || t('misc.unknownCity');
      const meta = cityMeta(city);

      if (!item.ok) {
        return h(
          'article',
          { className: 'dw-weather dw-error-card' },
          h(
            'div',
            { className: 'dw-weather-head' },
            h('div', { className: 'dw-weather-city' }, h('div', { className: 'dw-weather-name' }, name), meta ? h('div', { className: 'dw-weather-meta' }, meta) : null),
          ),
          h('div', { className: 'dw-error-title' }, t('result.failed')),
          h('div', { className: 'dw-error-text' }, localizeError(t, item.errorCode, item.error)),
          h(
            'button',
            { type: 'button', className: 'dw-btn dw-btn-ghost', onClick: onRetry },
            t('result.retry'),
          ),
        );
      }

      const weather = item.weather;
      return h(
        'article',
        { className: 'dw-weather' },
        h(
          'div',
          { className: 'dw-weather-head' },
          h(WeatherGlyph, { condition: weather.condition, size: 42 }),
          h(
            'div',
            { className: 'dw-weather-city' },
            h('div', { className: 'dw-weather-name', title: name }, name),
            meta ? h('div', { className: 'dw-weather-meta', title: meta }, meta) : null,
          ),
          weather.partial ? h('span', { className: 'dw-badge-soft' }, t('result.todayPartial')) : null,
        ),
        h(
          'div',
          { className: 'dw-weather-body' },
          h(
            'div',
            { className: 'dw-temp-row' },
            h('span', { className: 'dw-temp dw-temp-high', title: t('metric.high') }, degree(weather.temperatureMax)),
            h('span', { className: 'dw-temp dw-temp-unit' }, '°'),
            h('span', { className: 'dw-temp-sep' }, '/'),
            h('span', { className: 'dw-temp dw-temp-low', title: t('metric.low') }, degree(weather.temperatureMin)),
            h('span', { className: 'dw-temp dw-temp-unit' }, '°'),
          ),
          h('div', { className: 'dw-condition' }, t('cond.' + weather.condition)),
        ),
        h(
          'div',
          { className: 'dw-stats' },
          h(Stat, { label: t('metric.precip'), value: `${fixed1(weather.precipitationMm)} ${t('unit.mm')}` }),
          h(Stat, { label: t('metric.wind'), value: weather.windKmh === null ? '—' : `${weather.windKmh} ${t('unit.kmh')}` }),
          h(Stat, { label: t('metric.humidity'), value: weather.humidity === null ? '—' : `${weather.humidity}${t('unit.percent')}` }),
          h(Stat, { label: t('metric.cloud'), value: weather.cloudCover === null ? '—' : `${weather.cloudCover}${t('unit.percent')}` }),
        ),
        h(
          'div',
          { className: 'dw-weather-foot' },
          h('span', null, tr('result.coverage', { from: weather.coveredFrom, to: weather.coveredTo })),
          item.cached ? h('span', null, t('result.cached')) : null,
        ),
      );
    }

    function SkeletonCard() {
      return h(
        'div',
        { className: 'dw-weather dw-skeleton', 'aria-hidden': 'true' },
        h('div', { className: 'dw-skeleton-line is-title' }),
        h('div', { className: 'dw-skeleton-line is-temp' }),
        h('div', { className: 'dw-skeleton-line' }),
        h('div', { className: 'dw-skeleton-line is-short' }),
        h('div', { className: 'dw-skeleton-line is-short' }),
      );
    }

    function Panel({ t, setLanguage }) {
      const [state, setState] = useState(null);
      const [selectedDate, setSelectedDate] = useState('');
      const [draft, setDraft] = useState('');
      const [busy, setBusy] = useState('state');
      const [querying, setQuerying] = useState(false);
      const [savingSettings, setSavingSettings] = useState(false);
      const [forecast, setForecast] = useState(null);
      const [notice, setNotice] = useState(null);
      const [loadError, setLoadError] = useState(null);
      const [revision, setRevision] = useState(0);
      const [queryToken, setQueryToken] = useState(0);
      const [clearArmed, setClearArmed] = useState(false);
      const seqRef = useRef(0);
      const mountedRef = useRef(true);

      const activeLanguage = (typeof document !== 'undefined' && document.documentElement.lang)
        || (typeof navigator !== 'undefined' && navigator.language)
        || 'zh-CN';
      const intlLocale = intlLocaleFor(activeLanguage);
      const activeLanguageId = supportedLanguageId(activeLanguage);

      const tr = useMemo(
        () => (key, vars) => interpolate(t(key), vars),
        [t],
      );

      const cities = state ? state.cities : [];
      const dates = useMemo(
        () => (state ? Array.from({ length: 8 }, (_, index) => addDays(state.today, index)) : []),
        [state && state.today],
      );

      const loadState = async () => {
        setBusy('state');
        setLoadError(null);
        try {
          const next = await request('/state');
          if (!mountedRef.current) return;
          setState(next);
          setSelectedDate((current) => current || next.today);
        } catch (failure) {
          if (!mountedRef.current) return;
          setLoadError(failure);
        } finally {
          if (mountedRef.current) setBusy('');
        }
      };

      useEffect(() => {
        mountedRef.current = true;
        loadState();
        return () => {
          mountedRef.current = false;
        };
      }, []);

      useEffect(() => {
        if (!clearArmed) return undefined;
        const timer = setTimeout(() => setClearArmed(false), 4000);
        return () => clearTimeout(timer);
      }, [clearArmed]);

      useEffect(() => {
        if (!state || !selectedDate) return undefined;
        if (!state.cities.length) {
          setQuerying(false);
          setForecast(null);
          return undefined;
        }
        const seq = ++seqRef.current;
        let disposed = false;
        setQuerying(true);
        setForecast(null);
        request('/forecast', { method: 'POST', body: { date: selectedDate } })
          .then((next) => {
            if (!disposed && seq === seqRef.current) setForecast(next);
          })
          .catch((failure) => {
            if (!disposed && seq === seqRef.current) {
              setForecast({ ok: false, error: failure, results: [] });
            }
          })
          .finally(() => {
            if (!disposed && seq === seqRef.current) setQuerying(false);
          });
        return () => {
          disposed = true;
        };
      }, [selectedDate, revision, queryToken, state && state.cities.length]);

      const describe = (failure) => localizeError(t, failure && failure.code, failure && failure.message);

      const changeLanguage = (event) => {
        const id = event.target.value;
        setNotice(null);
        if (typeof setLanguage !== 'function') {
          setNotice({ kind: 'error', text: tr('settings.languageError', { message: t('error.ERROR') }) });
          return;
        }
        const result = setLanguage(id);
        if (result && result.ok === false) {
          setNotice({
            kind: 'error',
            text: tr('settings.languageError', { message: result.error || t('error.ERROR') }),
          });
        }
      };

      const changeTimezone = async (event) => {
        const next = Number(event.target.value);
        if (!Number.isFinite(next) || savingSettings) return;
        setSavingSettings(true);
        setNotice(null);
        try {
          const nextState = await request('/settings', {
            method: 'POST',
            body: { utcOffsetMinutes: next },
          });
          if (!mountedRef.current) return;
          setState(nextState);
          setSelectedDate((current) =>
            !current || current < nextState.today || current > nextState.range.max
              ? nextState.today
              : current,
          );
          setRevision((valueNow) => valueNow + 1);
          setNotice({ kind: 'ok', text: tr('settings.savedTimezone', { zone: formatUtcOffset(next) }) });
        } catch (failure) {
          if (mountedRef.current) {
            setNotice({ kind: 'error', text: tr('settings.timezoneError', { message: describe(failure) }) });
          }
        } finally {
          if (mountedRef.current) setSavingSettings(false);
        }
      };

      const addCities = async () => {
        const value = draft.trim();
        if (!value || busy) return;
        setBusy('add');
        setNotice(null);
        try {
          const result = await request('/cities/add', { method: 'POST', body: { cities: value } });
          if (!mountedRef.current) return;
          setDraft('');
          setState((current) => (current ? { ...current, cities: result.cities } : current));
          setRevision((valueNow) => valueNow + 1);
          const parts = [];
          if (result.added.length) parts.push(tr('notice.added', { n: result.added.length }));
          if (result.existing.length) parts.push(tr('notice.existing', { n: result.existing.length }));
          if (result.failed.length) parts.push(tr('notice.failed', { n: result.failed.length }));
          setNotice({
            kind: result.failed.length ? 'warn' : 'ok',
            text: parts.join(t('notice.sep')) || tr('notice.added', { n: 0 }),
            details: result.failed.map(
              (item) => `${item.input}${t('notice.detailSep')}${localizeError(t, item.code, item.error)}`,
            ),
          });
        } catch (failure) {
          if (mountedRef.current) {
            setNotice({ kind: 'error', text: tr('notice.addError', { message: describe(failure) }) });
          }
        } finally {
          if (mountedRef.current) setBusy('');
        }
      };

      const removeCity = async (city) => {
        if (busy) return;
        setBusy('remove');
        setNotice(null);
        try {
          const result = await request('/cities/remove', {
            method: 'POST',
            body: { id: city.id, city: city.label },
          });
          if (!mountedRef.current) return;
          setState((current) => (current ? { ...current, cities: result.cities } : current));
          setRevision((valueNow) => valueNow + 1);
          setNotice({ kind: 'ok', text: tr('notice.removed', { name: city.label }) });
        } catch (failure) {
          if (mountedRef.current) {
            setNotice({ kind: 'error', text: tr('notice.removeError', { message: describe(failure) }) });
          }
        } finally {
          if (mountedRef.current) setBusy('');
        }
      };

      const clearCities = async () => {
        if (busy || !cities.length) return;
        if (!clearArmed) {
          setClearArmed(true);
          return;
        }
        setBusy('clear');
        setNotice(null);
        try {
          const result = await request('/cities/clear', { method: 'POST', body: { confirm: true } });
          if (!mountedRef.current) return;
          setState((current) => (current ? { ...current, cities: [] } : current));
          setForecast(null);
          setRevision((valueNow) => valueNow + 1);
          setClearArmed(false);
          setNotice({ kind: 'ok', text: tr('notice.cleared', { n: result.cleared }) });
        } catch (failure) {
          if (mountedRef.current) {
            setNotice({ kind: 'error', text: tr('notice.clearError', { message: describe(failure) }) });
            setClearArmed(false);
          }
        } finally {
          if (mountedRef.current) setBusy('');
        }
      };

      const refresh = () => {
        if (busy || querying || !cities.length) return;
        setQueryToken((valueNow) => valueNow + 1);
      };

      if (!state) {
        return h(
          'div',
          { className: 'dw-page', role: 'main', 'aria-label': t('aria.panel') },
          h('style', null, CSS),
          loadError
            ? h(
                'div',
                { className: 'dw-offline' },
                h('div', { className: 'dw-empty-icon' }, h(WeatherGlyph, { condition: 'fog', size: 54 })),
                h('div', { className: 'dw-offline-title' }, t('state.offline')),
                h('div', { className: 'dw-offline-text' }, t('state.offlineHint')),
                h('div', { className: 'dw-offline-text' }, describe(loadError)),
                h('button', { type: 'button', className: 'dw-btn', onClick: loadState }, t('state.retry')),
              )
            : h(
                'div',
                { className: 'dw-offline' },
                h('div', { className: 'dw-spinner', 'aria-hidden': 'true' }),
                h('div', { className: 'dw-offline-text' }, t('state.loading')),
              ),
        );
      }

      const results = forecast && Array.isArray(forecast.results) ? forecast.results : [];
      const failures = results.filter((item) => !item.ok).length;
      const showSkeletons = querying && !results.length;
      const queryFailed = forecast && forecast.ok === false && !results.length;
      const dateLabel = selectedDate
        ? formatDate(selectedDate, intlLocale, { month: 'short', day: 'numeric', weekday: 'short' })
        : t('misc.range');

      const chipLabel = (date, index) => {
        if (index === 0) return t('date.today');
        if (index === 1) return t('date.tomorrow');
        if (index === 2) return t('date.dayAfter');
        return formatDate(date, intlLocale, { weekday: 'short' });
      };

      return h(
        'div',
        { className: 'dw-page', role: 'main', 'aria-label': t('aria.panel') },
        h('style', null, CSS),
        h(
          'div',
          { className: 'dw-inner' },
          h(
            'header',
            { className: 'dw-head' },
            h(
              'div',
              { className: 'dw-head-main' },
              h('div', { className: 'dw-mark' }, h(WeatherGlyph, { condition: 'partly-cloudy', size: 27 })),
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'dw-title-row' },
                  h('h1', { className: 'dw-title' }, t('panel.title')),
                  h('span', { className: 'dw-badge' }, t('panel.badge')),
                ),
                h('div', { className: 'dw-sub' }, t('panel.subtitle')),
              ),
            ),
          ),

          h(
            'section',
            { className: 'dw-settings', 'aria-label': t('settings.language') + ' / ' + t('settings.timezone') },
            h(
              'label',
              { className: 'dw-setting' },
              h('span', { className: 'dw-label' }, t('settings.language')),
              h(
                'select',
                {
                  className: 'dw-select',
                  value: activeLanguageId,
                  disabled: savingSettings,
                  onChange: changeLanguage,
                  'aria-label': t('settings.language'),
                },
                SUPPORTED_LANGUAGES.map((language) =>
                  h('option', { key: language.id, value: language.id }, language.label),
                ),
              ),
            ),
            h(
              'label',
              { className: 'dw-setting' },
              h('span', { className: 'dw-label' }, t('settings.timezone')),
              h(
                'select',
                {
                  className: 'dw-select',
                  value: state.utcOffsetMinutes,
                  disabled: savingSettings,
                  onChange: changeTimezone,
                  'aria-label': t('settings.timezone'),
                },
                timezoneOptions(state.utcOffsetMinutes).map((option) =>
                  h('option', { key: option.value, value: option.value }, option.label),
                ),
              ),
            ),
            savingSettings ? h('span', { className: 'dw-settings-status' }, t('settings.saving')) : null,
            h(
              'div',
              { className: 'dw-settings-hint' },
              `${t('settings.languageHint')} ${t('settings.timezoneHint')}`,
            ),
          ),

          notice
            ? h(
                'div',
                {
                  className: 'dw-notice dw-notice-' + notice.kind,
                  role: notice.kind === 'error' ? 'alert' : 'status',
                },
                h(
                  'div',
                  { className: 'dw-notice-body' },
                  h('div', { className: 'dw-notice-text' }, notice.text),
                  notice.details && notice.details.length
                    ? h('ul', { className: 'dw-notice-details' }, notice.details.map((line, index) => h('li', { key: index }, line)))
                    : null,
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dw-icon-btn',
                    onClick: () => setNotice(null),
                    'aria-label': t('aria.dismiss'),
                  },
                  '×',
                ),
              )
            : null,

          h(
            'section',
            { className: 'dw-toolbar' },
            h(
              'div',
              { className: 'dw-toolbar-block' },
              h('div', { className: 'dw-label' }, t('date.label')),
              h(
                'div',
                { className: 'dw-date-row' },
                h('input', {
                  type: 'date',
                  className: 'dw-date-input',
                  value: selectedDate,
                  min: state.today,
                  max: state.range.max,
                  'aria-label': t('aria.date'),
                  onChange: (event) => {
                    if (event.target.value) setSelectedDate(event.target.value);
                  },
                }),
                h('span', { className: 'dw-date-hint' }, t('date.rangeHint')),
              ),
              h(
                'div',
                { className: 'dw-chips', role: 'group', 'aria-label': t('date.label') },
                dates.map((date, index) =>
                  h(
                    'button',
                    {
                      key: date,
                      type: 'button',
                      className: 'dw-chip' + (date === selectedDate ? ' is-active' : ''),
                      onClick: () => setSelectedDate(date),
                      title: formatDate(date, intlLocale, { month: 'long', day: 'numeric', weekday: 'long' }),
                    },
                    chipLabel(date, index),
                  ),
                ),
              ),
            ),
            h(
              'div',
              { className: 'dw-query-block' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dw-btn dw-btn-primary' + (Boolean(busy) || querying || !cities.length ? ' is-disabled' : ''),
                  'aria-disabled': Boolean(busy) || querying || !cities.length,
                  onClick: refresh,
                  'aria-label': t('aria.refresh'),
                },
                querying ? t('query.running') : t('query.run'),
              ),
            ),
          ),

          h(
            'div',
            { className: 'dw-columns' },
            h(
              'aside',
              { className: 'dw-side' },
              h(
                'section',
                { className: 'dw-card dw-manager' },
                h(
                  'div',
                  { className: 'dw-section-head' },
                  h('h2', { className: 'dw-section-title' }, t('city.title')),
                  h('span', { className: 'dw-count' }, tr('city.count', { n: cities.length })),
                ),
                h('textarea', {
                  className: 'dw-textarea',
                  value: draft,
                  placeholder: t('city.placeholder'),
                  'aria-label': t('aria.cityInput'),
                  rows: 3,
                  onChange: (event) => setDraft(event.target.value),
                  onKeyDown: (event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') addCities();
                  },
                }),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dw-btn dw-btn-primary' + (Boolean(busy) || !draft.trim() ? ' is-disabled' : ''),
                    'aria-disabled': Boolean(busy) || !draft.trim(),
                    onClick: addCities,
                  },
                  busy === 'add' ? t('city.adding') : t('city.add'),
                ),
                h('p', { className: 'dw-hint' }, t('city.hint')),
                cities.length
                  ? h(
                      'ul',
                      { className: 'dw-city-list', 'aria-label': t('city.listLabel') },
                      cities.map((city) =>
                        h(
                          'li',
                          { className: 'dw-city-row', key: city.id },
                          h('span', { className: 'dw-city-dot', 'aria-hidden': 'true' }),
                          h(
                            'div',
                            { className: 'dw-city-main' },
                            h('div', { className: 'dw-city-name', title: city.label }, city.label),
                            cityMeta(city) ? h('div', { className: 'dw-city-meta', title: cityMeta(city) }, cityMeta(city)) : null,
                          ),
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'dw-city-remove',
                              disabled: Boolean(busy),
                              onClick: () => removeCity(city),
                              'aria-label': tr('city.remove', { name: city.label }),
                              title: tr('city.remove', { name: city.label }),
                            },
                            '×',
                          ),
                        ),
                      ),
                    )
                  : h('p', { className: 'dw-hint' }, t('city.empty')),
                h(
                  'div',
                  { className: 'dw-city-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dw-btn dw-btn-ghost dw-btn-danger' + (Boolean(busy) || !cities.length ? ' is-disabled' : ''),
                      'aria-disabled': Boolean(busy) || !cities.length,
                      onClick: clearCities,
                    },
                    clearArmed ? t('city.clearArmed') : t('city.clear'),
                  ),
                  clearArmed
                    ? h(
                        'button',
                        { type: 'button', className: 'dw-btn dw-btn-ghost', onClick: () => setClearArmed(false) },
                        t('city.clearCancel'),
                      )
                    : null,
                ),
              ),
            ),

            h(
              'section',
              { className: 'dw-results', 'aria-label': t('aria.results'), 'aria-busy': querying },
              h(
                'div',
                { className: 'dw-results-head' },
                h(
                  'div',
                  null,
                  h('h2', { className: 'dw-results-title' }, tr('result.title', { date: dateLabel })),
                  h(
                    'div',
                    { className: 'dw-results-sub' },
                    results.length
                      ? tr('result.count', { n: results.length })
                      : t('query.hint'),
                    forecast && forecast.queriedAt
                      ? ` · ${tr('result.updated', {
                        time: formatClock(forecast.queriedAt, intlLocale, state.utcOffsetMinutes),
                      })}`
                      : '',
                  ),
                ),
                h(
                  'div',
                  { className: 'dw-results-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dw-btn dw-btn-ghost' + (Boolean(busy) || querying || !cities.length ? ' is-disabled' : ''),
                      'aria-disabled': Boolean(busy) || querying || !cities.length,
                      onClick: refresh,
                    },
                    querying ? t('query.running') : t('query.refresh'),
                  ),
                ),
              ),

              failures
                ? h('div', { className: 'dw-inline-warn' }, tr('result.partialFail', { n: failures }))
                : null,

              !cities.length
                ? h(
                    'div',
                    { className: 'dw-empty' },
                    h('div', { className: 'dw-empty-icon' }, h(WeatherGlyph, { condition: 'partly-cloudy', size: 56 })),
                    h('div', { className: 'dw-empty-title' }, t('result.noCities')),
                    h('div', { className: 'dw-empty-text' }, t('result.noCitiesHint')),
                  )
                : showSkeletons
                  ? h('div', { className: 'dw-weather-grid' }, Array.from({ length: 3 }, (_, index) => h(SkeletonCard, { key: index })))
                  : queryFailed
                    ? h(
                        'div',
                        { className: 'dw-empty' },
                        h('div', { className: 'dw-empty-icon' }, h(WeatherGlyph, { condition: 'fog', size: 52 })),
                        h('div', { className: 'dw-empty-title' }, t('result.failed')),
                        h('div', { className: 'dw-empty-text' }, describe(forecast.error)),
                        h('button', { type: 'button', className: 'dw-btn', onClick: refresh }, t('result.retry')),
                      )
                    : results.length
                      ? h(
                          'div',
                          { className: 'dw-weather-grid' },
                          results.map((item, index) =>
                            h(ForecastCard, {
                              key: (item.city && item.city.id) || item.input || index,
                              item,
                              t,
                              tr,
                              intlLocale,
                              onRetry: refresh,
                            }),
                          ),
                        )
                      : h(
                          'div',
                          { className: 'dw-empty' },
                          h('div', { className: 'dw-empty-icon' }, h(WeatherGlyph, { condition: 'clear', size: 56 })),
                          h('div', { className: 'dw-empty-title' }, t('result.empty')),
                          h('div', { className: 'dw-empty-text' }, t('result.emptyHint')),
                        ),
            ),
          ),

          h(
            'footer',
            { className: 'dw-foot' },
            h('span', { className: 'dw-foot-item' }, t('footer.source')),
            h('span', { className: 'dw-foot-item' }, t('footer.cache')),
            h('span', { className: 'dw-foot-item' }, t('footer.automation')),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const locale = ctx.get('locale');
        if (locale) {
          // DSH ships zh, en, es, fr, and de. Traditional Chinese, Korean, and
          // Malay are external language packs, so register their definitions
          // before their dictionaries.
          if (typeof locale.addLanguage === 'function') {
            for (const pack of [
              { id: 'zh-TW', label: '繁體中文', fallback: 'zh' },
              { id: 'ko', label: '한국어', fallback: 'en' },
              { id: 'ms', label: 'Bahasa Melayu', fallback: 'en' },
            ]) {
              ctx.effect(
                () => locale.addLanguage(pack),
                `dsh-weather: ${pack.id} language`,
              );
            }
          }

          for (const [id, dictionary] of Object.entries({
            'zh': ZH,
            'en': EN,
            'zh-TW': ZH_TW,
            'es': ES,
            'ko': KO,
            'fr': FR,
            'de': DE,
            'ms': MS,
          })) {
            ctx.effect(
              () => locale.register(NS, id, dictionary),
              `dsh-weather: ${id} dictionary`,
            );
          }
        }
        const t = locale && locale.bind ? locale.bind(NS) : (key) => ZH[key] || key;
        const setLanguage = (id) => {
          if (!locale || typeof locale.setLocale !== 'function') {
            return { ok: false, error: t('error.ERROR') };
          }
          try {
            locale.setLocale(id);
            return { ok: true };
          } catch (error) {
            return { ok: false, error: String((error && error.message) || error) };
          }
        };

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            { name: 'sidebar.panellist', id: PANEL_ID, order: 23, label: () => t('panel.title') },
            PanelIcon,
          ),
        );

        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: PANEL_ID }, function DshWeatherPanel() {
            return h(Panel, { t, setLanguage });
          }),
        );
      },
    };
  },
});
