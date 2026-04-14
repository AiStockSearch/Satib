export const OSM_LIGHT_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_DARK_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png';

function assertFiniteMapParams(latitude: number, longitude: number, zoom: number): void {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new TypeError('buildLeafletOsmMapHtml: latitude and longitude must be finite numbers');
  }
  if (latitude < -90 || latitude > 90) {
    throw new TypeError('buildLeafletOsmMapHtml: latitude must be in [-90, 90]');
  }
  if (longitude < -180 || longitude > 180) {
    throw new TypeError('buildLeafletOsmMapHtml: longitude must be in [-180, 180]');
  }
  if (!Number.isFinite(zoom) || zoom < 1 || zoom > 22) {
    throw new TypeError('buildLeafletOsmMapHtml: zoom must be a finite number in [1, 22]');
  }
}

export function isValidLeafletMapCoordinate(latitude: number, longitude: number): boolean {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

export type BuildLeafletOsmMapHtmlParams = {
  latitude: number;
  longitude: number;
  darkMode: boolean;
  /**
   * true: маркер + tap по карте → postMessage pick (как в MapShell).
   * false: только тайлы, без маркера (маркер рисуется в RN поверх WebView).
   */
  interactive: boolean;
  /** Leaflet zoom; по умолчанию 14 (как в MapShell). */
  zoom?: number;
};

/**
 * HTML для встроенного OSM-превью через Leaflet внутри WebView (Android / fallback).
 */
export function buildLeafletOsmMapHtml(params: BuildLeafletOsmMapHtmlParams): string {
  const { latitude, longitude, darkMode, interactive } = params;
  const zoom = params.zoom ?? 14;
  assertFiniteMapParams(latitude, longitude, zoom);
  const tiles = darkMode ? OSM_DARK_TILES : OSM_LIGHT_TILES;
  const bg = darkMode ? '#111' : '#fff';

  const mapOptionsJson = interactive
    ? JSON.stringify({ zoomControl: false })
    : JSON.stringify({
        zoomControl: false,
        dragging: false,
        touchZoom: false,
        doubleClickZoom: false,
        scrollWheelZoom: false,
        boxZoom: false,
        keyboard: false,
      });

  const interactiveScript = interactive
    ? `
      const marker = L.marker([${latitude}, ${longitude}]).addTo(map);
      function emit(lat, lng) {
        window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'pick', latitude: lat, longitude: lng }));
      }
      map.on('click', function(e) {
        marker.setLatLng(e.latlng);
        emit(e.latlng.lat, e.latlng.lng);
      });
    `
    : '';

  return `
<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
    <style>
      html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: ${bg}; }
      .leaflet-control-container { display: none; }
    </style>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  </head>
  <body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
      const map = L.map('map', ${mapOptionsJson}).setView([${latitude}, ${longitude}], ${zoom});
      L.tileLayer('${tiles}', { maxZoom: 20, subdomains: 'abc' }).addTo(map);
      ${interactiveScript}
    </script>
  </body>
</html>`;
}
