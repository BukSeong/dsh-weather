# Third-party notices

## China city coordinates

`lib/china-cities.json` is a compact derivative of
[qfz9527/city-geo](https://github.com/qfz9527/city-geo), which is distributed
under the **Mulan PSL v2** license
(<http://license.coscl.org.cn/MulanPSL2>).

The upstream project lists these data sources:

- [Administrative-divisions-of-China](https://github.com/modood/Administrative-divisions-of-China)
- Baidu Maps API

Only city names, province names, and center coordinates are retained. The
runtime plugin does not call Baidu services or require a Baidu API key.

## Weather data

Weather forecasts come from **MET Norway Locationforecast 2.0**, licensed under
**CC BY 4.0**. Attribution: MET Norway / Norwegian Meteorological Institute,
<https://www.met.no/>.

## International geocoding

Unmatched and international place searches use the **Open-Meteo Geocoding API**
(<https://open-meteo.com/>), whose place data is derived from **GeoNames**
(<https://www.geonames.org/>, CC BY 4.0).
