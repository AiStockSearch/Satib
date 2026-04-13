import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const baseDir = resolve(process.cwd(), 'node_modules/react-native-yamap/android/src/main/java/ru/vvdev/yamap');

function patchFile(path, replacements) {
  if (!existsSync(path)) {
    console.log(`[postinstall] skip missing file: ${path}`);
    return;
  }

  let source = readFileSync(path, 'utf8');
  let changed = false;

  for (const [from, to] of replacements) {
    if (source.includes(from)) {
      source = source.split(from).join(to);
      changed = true;
    }
  }

  if (changed) {
    writeFileSync(path, source, 'utf8');
    console.log(`[postinstall] patched kotlin compat: ${path}`);
  } else {
    console.log(`[postinstall] kotlin compat already applied: ${path}`);
  }
}

patchFile(resolve(baseDir, 'YamapViewManager.kt'), [
  [
    'override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>?',
    'override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any>?',
  ],
  ['findRoutes(view, args.getArray(0), args.getArray(1), args.getString(2))', 'findRoutes(view, args.getArray(0), args.getArray(1), args.getString(2) ?: "")'],
  ['view.emitWorldToScreenPoints(args.getArray(0), args.getString(1))', 'args.getArray(0)?.let { points ->\n                    view.emitWorldToScreenPoints(points, args.getString(1))\n                }'],
  ['view.emitScreenToWorldPoints(args.getArray(0), args.getString(1))', 'args.getArray(0)?.let { points ->\n                    view.emitScreenToWorldPoints(points, args.getString(1))\n                }'],
  ['vehicles.add(jsVehicles.getString(i))', 'jsVehicles.getString(i)?.let { vehicles.add(it) }'],
  ['return MapBuilder.builder<String, Any>()\n            .build()', 'return MapBuilder.builder<String, Any>()\n            .build()\n            .toMutableMap()'],
  ['            .build()\n            .toMutableMap()\n            .toMutableMap()', '            .build()\n            .toMutableMap()'],
]);

patchFile(resolve(baseDir, 'ClusteredYamapViewManager.kt'), [
  [
    'override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>?',
    'override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any>?',
  ],
  ['findRoutes(view, args.getArray(0), args.getArray(1), args.getString(2))', 'findRoutes(view, args.getArray(0), args.getArray(1), args.getString(2) ?: "")'],
  ['view.emitWorldToScreenPoints(args.getArray(0), args.getString(1))', 'args.getArray(0)?.let { points ->\n                    view.emitWorldToScreenPoints(points, args.getString(1))\n                }'],
  ['view.emitScreenToWorldPoints(args.getArray(0), args.getString(1))', 'args.getArray(0)?.let { points ->\n                    view.emitScreenToWorldPoints(points, args.getString(1))\n                }'],
  ['fun setClusteredMarkers(view: View, points: ReadableArray) {', 'fun setClusteredMarkers(view: View, points: ReadableArray?) {'],
  ['castToYaMapView(view).setClusteredMarkers(points.toArrayList())', 'if (points == null) return\n        castToYaMapView(view).setClusteredMarkers(points.toArrayList() as ArrayList<Any>)'],
  ['vehicles.add(jsVehicles.getString(i))', 'jsVehicles.getString(i)?.let { vehicles.add(it) }'],
  ['return MapBuilder.builder<String, Any>()\n            .build()', 'return MapBuilder.builder<String, Any>()\n            .build()\n            .toMutableMap()'],
  ['            .build()\n            .toMutableMap()\n            .toMutableMap()', '            .build()\n            .toMutableMap()'],
]);

patchFile(resolve(baseDir, 'YamapMarkerManager.kt'), [
  [
    'override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>?',
    'override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any>?',
  ],
  ['val lon = markerPoint.getDouble("lon").toFloat()', 'val lon = markerPoint?.getDouble("lon")?.toFloat() ?: return'],
  ['            .build()', '            .build()\n            .toMutableMap()'],
  ['            .toMutableMap()\n            .toMutableMap()', '            .toMutableMap()'],
]);

patchFile(resolve(baseDir, 'YamapCircleManager.kt'), [
  [
    'override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>?',
    'override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any>?',
  ],
  ['            .build()', '            .build()\n            .toMutableMap()'],
  ['override fun getExportedCustomBubblingEventTypeConstants(): MutableMap<String, Any>? {\n        return MapBuilder.builder<String, Any>()\n            .build()\n    }', 'override fun getExportedCustomBubblingEventTypeConstants(): MutableMap<String, Any>? {\n        return MapBuilder.builder<String, Any>()\n            .build()\n            .toMutableMap()\n    }'],
  ['            .toMutableMap()\n            .toMutableMap()', '            .toMutableMap()'],
]);

patchFile(resolve(baseDir, 'YamapPolygonManager.kt'), [
  [
    'override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>?',
    'override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any>?',
  ],
  ['            .build()', '            .build()\n            .toMutableMap()'],
  ['override fun getExportedCustomBubblingEventTypeConstants(): MutableMap<String, Any>? {\n        return MapBuilder.builder<String, Any>()\n            .build()\n    }', 'override fun getExportedCustomBubblingEventTypeConstants(): MutableMap<String, Any>? {\n        return MapBuilder.builder<String, Any>()\n            .build()\n            .toMutableMap()\n    }'],
  ['            .toMutableMap()\n            .toMutableMap()', '            .toMutableMap()'],
]);

patchFile(resolve(baseDir, 'YamapPolylineManager.kt'), [
  [
    'override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>?',
    'override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any>?',
  ],
  ['            .build()', '            .build()\n            .toMutableMap()'],
  ['override fun getExportedCustomBubblingEventTypeConstants(): MutableMap<String, Any>? {\n        return MapBuilder.builder<String, Any>()\n            .build()\n    }', 'override fun getExportedCustomBubblingEventTypeConstants(): MutableMap<String, Any>? {\n        return MapBuilder.builder<String, Any>()\n            .build()\n            .toMutableMap()\n    }'],
  ['            .toMutableMap()\n            .toMutableMap()', '            .toMutableMap()'],
]);

patchFile(resolve(baseDir, 'view/YamapView.kt'), [
  ['val p = worldPoints.getMap(i)\n            val worldPoint = Point(p.getDouble("lat"), p.getDouble("lon"))', 'val p = worldPoints.getMap(i)\n            if (p == null) continue\n            val worldPoint = Point(p.getDouble("lat"), p.getDouble("lon"))'],
  ['val p = screenPoints.getMap(i)\n            val screenPoint = ScreenPoint(p.getDouble("x").toFloat(), p.getDouble("y").toFloat())', 'val p = screenPoints.getMap(i)\n            if (p == null) continue\n            val screenPoint = ScreenPoint(p.getDouble("x").toFloat(), p.getDouble("y").toFloat())'],
  ['if ((!params!!.hasKey("lat") || params.isNull("lat")) || (!params.hasKey("lon") && params.isNull(', 'if (params == null) return\n        if ((!params.hasKey("lat") || params.isNull("lat")) || (!params.hasKey("lon") && params.isNull('],
  ['if (params!!.hasKey("horizontal") && !params.isNull("horizontal")) {', 'if (params == null) return\n        if (params.hasKey("horizontal") && !params.isNull("horizontal")) {'],
  ['fun setLogoPadding(params: ReadableMap?) {\n        val horizontalPadding =', 'fun setLogoPadding(params: ReadableMap?) {\n        if (params == null) return\n        val horizontalPadding ='],
  ['if ((params!!.hasKey("horizontal") && !params.isNull("horizontal"))) params.getInt("horizontal") else 0', 'if ((params.hasKey("horizontal") && !params.isNull("horizontal"))) params.getInt("horizontal") else 0'],
  ['wTransports.putArray(key, Arguments.fromList(value))', 'wTransports.putArray(key, Arguments.fromList(value ?: emptyList<String?>()))'],
  ['wTransports.putArray(key, Arguments.fromList(value ?: emptyList()))', 'wTransports.putArray(key, Arguments.fromList(value ?: emptyList<String?>()))'],
]);
