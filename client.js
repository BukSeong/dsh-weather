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
      'panel.title': 'DSH气象局',
      'panel.subtitle': '国内外城市 · 今天起 7 天逐日预报',
      'panel.badge': '批量',
      'date.label': '日期',
      'date.rangeHint': '今天起 7 天内（共 8 个日历日）',
      'date.today': '今天',
      'date.tomorrow': '明天',
      'date.dayAfter': '后天',
      'city.title': '城市',
      'city.count': '已保存 {n} 个',
      'city.placeholder': '输入城市名，可一次粘贴多个\n例如：北京、上海、London、New York',
      'city.add': '添加城市',
      'city.adding': '解析中…',
      'city.hint': '换行、逗号、分号分隔；同名城市可用 城市|国家',
      'city.empty': '还没有城市。添加一个或多个城市后，即可批量查询。',
      'city.remove': '移除 {name}',
      'city.clear': '清空城市',
      'city.clearArmed': '再点一次清空',
      'city.clearCancel': '取消',
      'city.listLabel': '已保存城市',
      'query.run': '查询天气',
      'query.running': '查询中…',
      'query.refresh': '刷新',
      'query.hint': '一次查询全部已保存城市',
      'result.title': '{date} 的预报',
      'result.count': '{n} 个城市',
      'result.loading': '正在查询天气预报…',
      'result.empty': '选择日期后查看预报',
      'result.emptyHint': '添加城市后，这里会显示每个城市的天气卡片。',
      'result.failed': '查询失败',
      'result.retry': '重试',
      'result.todayPartial': '今日为剩余时段预报',
      'result.cached': '缓存',
      'result.coverage': '覆盖 {from}–{to}',
      'result.noCities': '还没有可查询的城市',
      'result.noCitiesHint': '在城市面板中批量添加城市，或使用 weather_forecast 工具直接传入城市。',
      'result.partialFail': '{n} 个城市查询失败',
      'result.updated': '{time} 更新',
      'metric.high': '最高',
      'metric.low': '最低',
      'metric.precip': '降水',
      'metric.wind': '最大风速',
      'metric.humidity': '湿度',
      'metric.cloud': '云量',
      'unit.mm': 'mm',
      'unit.kmh': 'km/h',
      'unit.percent': '%',
      'cond.clear': '晴',
      'cond.fair': '晴间多云',
      'cond.partly-cloudy': '多云',
      'cond.cloudy': '阴',
      'cond.fog': '雾',
      'cond.rain': '雨',
      'cond.heavy-rain': '大雨',
      'cond.shower': '阵雨',
      'cond.sleet': '雨夹雪',
      'cond.snow': '雪',
      'cond.thunder': '雷雨',
      'cond.unknown': '天气未知',
      'notice.added': '已添加 {n} 个城市',
      'notice.existing': '跳过 {n} 个重复城市',
      'notice.failed': '{n} 个城市未找到',
      'notice.removed': '已移除 {name}',
      'notice.cleared': '已清空 {n} 个城市',
      'notice.addError': '添加失败：{message}',
      'notice.removeError': '移除失败：{message}',
      'notice.clearError': '清空失败：{message}',
      'notice.queryError': '查询失败：{message}',
      'notice.dismiss': '关闭通知',
      'notice.sep': '，',
      'notice.detailSep': '：',
      'state.loading': '正在连接 DSH 气象局…',
      'state.offline': '无法连接插件后端',
      'state.offlineHint': '请确认插件已启用，然后重试。',
      'state.retry': '重试',
      'error.NOT_FOUND': '没有找到这个城市，请尝试更完整的名称或英文名。',
      'error.INVALID_CITY': '城市名无效。',
      'error.DATE_INVALID': '日期格式无效。',
      'error.DATE_OUT_OF_RANGE': '日期超出范围：只能查询今天起 7 天内。',
      'error.NO_CITIES': '还没有可查询的城市。',
      'error.NO_DATA': '该日期暂无逐小时预报，请换一天或稍后重试。',
      'error.NETWORK': '网络连接失败，请检查网络后重试。',
      'error.TIMEOUT': '请求超时，请稍后重试。',
      'error.UPSTREAM': '天气服务暂时不可用，请稍后重试。',
      'error.RATE_LIMITED': '请求过于频繁，请稍后重试。',
      'error.LIMIT': '数量超过上限，请减少城市后重试。',
      'error.BAD_JSON': '请求格式有误，请重试。',
      'error.BAD_REQUEST': '请求参数有误，请检查后重试。',
      'error.BODY_TOO_LARGE': '一次提交的内容过多，请减少城市数量。',
      'error.CONFIRM_REQUIRED': '需要确认后才能清空。',
      'error.FORBIDDEN': '请求来源不受支持。',
      'error.ERROR': '插件内部错误，请稍后重试。',
      'footer.source': '天气：MET Norway（CC BY 4.0）· 地理：本地中国城市库 / Open-Meteo',
      'footer.cache': '结果缓存 10 分钟',
      'footer.automation': '自动化工具：weather_forecast / weather_cities',
      'aria.panel': 'DSH气象局面板',
      'aria.date': '选择预报日期',
      'aria.cityInput': '批量输入城市名',
      'aria.results': '天气预报结果',
      'aria.dismiss': '关闭通知',
      'aria.remove': '移除 {name}',
      'aria.refresh': '刷新天气预报',
      'misc.unknownCity': '未知城市',
      'misc.range': '—',
    };

    const EN = {
      'panel.title': 'DSH Weather Bureau',
      'panel.subtitle': 'Cities at home and abroad · daily forecasts for the next 7 days',
      'panel.badge': 'Batch',
      'date.label': 'Date',
      'date.rangeHint': 'Today through 7 days ahead (8 calendar days)',
      'date.today': 'Today',
      'date.tomorrow': 'Tomorrow',
      'date.dayAfter': 'In 2 days',
      'city.title': 'Cities',
      'city.count': '{n} saved',
      'city.placeholder': 'Type city names; paste several at once\nFor example: Beijing, Shanghai, London, New York',
      'city.add': 'Add cities',
      'city.adding': 'Resolving…',
      'city.hint': 'Separate with new lines, commas, or semicolons; use City|Country for ambiguous names',
      'city.empty': 'No cities yet. Add one or more cities to query them together.',
      'city.remove': 'Remove {name}',
      'city.clear': 'Clear cities',
      'city.clearArmed': 'Click again to clear',
      'city.clearCancel': 'Cancel',
      'city.listLabel': 'Saved cities',
      'query.run': 'Get forecast',
      'query.running': 'Querying…',
      'query.refresh': 'Refresh',
      'query.hint': 'Queries every saved city at once',
      'result.title': 'Forecast for {date}',
      'result.count': '{n} cities',
      'result.loading': 'Fetching the forecast…',
      'result.empty': 'Pick a date to see the forecast',
      'result.emptyHint': 'After you add cities, each one gets a weather card here.',
      'result.failed': 'Forecast failed',
      'result.retry': 'Retry',
      'result.todayPartial': 'Remaining hours of today',
      'result.cached': 'Cached',
      'result.coverage': 'Covers {from}–{to}',
      'result.noCities': 'No cities to query yet',
      'result.noCitiesHint': 'Add cities in the Cities box, or pass cities directly through the weather_forecast tool.',
      'result.partialFail': '{n} cities failed',
      'result.updated': 'Updated {time}',
      'metric.high': 'High',
      'metric.low': 'Low',
      'metric.precip': 'Precipitation',
      'metric.wind': 'Max wind',
      'metric.humidity': 'Humidity',
      'metric.cloud': 'Cloud cover',
      'unit.mm': 'mm',
      'unit.kmh': 'km/h',
      'unit.percent': '%',
      'cond.clear': 'Clear',
      'cond.fair': 'Fair',
      'cond.partly-cloudy': 'Partly cloudy',
      'cond.cloudy': 'Cloudy',
      'cond.fog': 'Fog',
      'cond.rain': 'Rain',
      'cond.heavy-rain': 'Heavy rain',
      'cond.shower': 'Showers',
      'cond.sleet': 'Sleet',
      'cond.snow': 'Snow',
      'cond.thunder': 'Thunderstorms',
      'cond.unknown': 'Unknown',
      'notice.added': 'Added {n} cities',
      'notice.existing': 'Skipped {n} duplicate cities',
      'notice.failed': '{n} cities not found',
      'notice.removed': 'Removed {name}',
      'notice.cleared': 'Cleared {n} cities',
      'notice.addError': 'Could not add cities: {message}',
      'notice.removeError': 'Could not remove the city: {message}',
      'notice.clearError': 'Could not clear cities: {message}',
      'notice.queryError': 'Forecast failed: {message}',
      'notice.dismiss': 'Dismiss notification',
      'notice.sep': ', ',
      'notice.detailSep': ': ',
      'state.loading': 'Connecting to DSH Weather Bureau…',
      'state.offline': 'Cannot reach the plugin backend',
      'state.offlineHint': 'Make sure the plugin is enabled, then retry.',
      'state.retry': 'Retry',
      'error.NOT_FOUND': 'City not found. Try a fuller name or the English name.',
      'error.INVALID_CITY': 'The city name is not valid.',
      'error.DATE_INVALID': 'The date format is not valid.',
      'error.DATE_OUT_OF_RANGE': 'That date is outside the range: use today through the next 7 days.',
      'error.NO_CITIES': 'There are no cities to query.',
      'error.NO_DATA': 'No hourly forecast is available for that date. Try another day or retry later.',
      'error.NETWORK': 'Network connection failed. Check the connection and retry.',
      'error.TIMEOUT': 'The request timed out. Try again shortly.',
      'error.UPSTREAM': 'The weather service is temporarily unavailable. Try again shortly.',
      'error.RATE_LIMITED': 'Too many requests. Try again shortly.',
      'error.LIMIT': 'The limit was exceeded. Remove some cities and retry.',
      'error.BAD_JSON': 'The request was malformed. Try again.',
      'error.BAD_REQUEST': 'The request parameters are not valid. Check them and retry.',
      'error.BODY_TOO_LARGE': 'Too much text was submitted. Add fewer cities at once.',
      'error.CONFIRM_REQUIRED': 'Confirmation is required before clearing.',
      'error.FORBIDDEN': 'The request origin is not supported.',
      'error.ERROR': 'The plugin hit an internal error. Try again shortly.',
      'footer.source': 'Weather: MET Norway (CC BY 4.0) · Geocoding: local China cities / Open-Meteo',
      'footer.cache': 'Results cached for 10 minutes',
      'footer.automation': 'Automation tools: weather_forecast / weather_cities',
      'aria.panel': 'DSH Weather Bureau panel',
      'aria.date': 'Choose a forecast date',
      'aria.cityInput': 'Enter multiple city names',
      'aria.results': 'Weather forecast results',
      'aria.dismiss': 'Dismiss notification',
      'aria.remove': 'Remove {name}',
      'aria.refresh': 'Refresh the forecast',
      'misc.unknownCity': 'Unknown city',
      'misc.range': '—',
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

    function formatClock(iso, locale) {
      try {
        return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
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

    function Panel({ t }) {
      const [state, setState] = useState(null);
      const [selectedDate, setSelectedDate] = useState('');
      const [draft, setDraft] = useState('');
      const [busy, setBusy] = useState('state');
      const [querying, setQuerying] = useState(false);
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
      const intlLocale = String(activeLanguage).toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US';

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
                      ? ` · ${tr('result.updated', { time: formatClock(forecast.queriedAt, intlLocale) })}`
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
          ctx.effect(() => locale.register(NS, 'zh', ZH), 'dsh-weather: zh dictionary');
          ctx.effect(() => locale.register(NS, 'en', EN), 'dsh-weather: en dictionary');
        }
        const t = locale && locale.bind ? locale.bind(NS) : (key) => ZH[key] || key;

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            { name: 'sidebar.panellist', id: PANEL_ID, order: 23, label: () => t('panel.title') },
            PanelIcon,
          ),
        );

        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: PANEL_ID }, function DshWeatherPanel() {
            return h(Panel, { t });
          }),
        );
      },
    };
  },
});
