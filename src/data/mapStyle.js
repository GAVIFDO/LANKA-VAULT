export const MAP_STYLE = {
  version: 8,
  sources: {
    'esri-imagery': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution: 'Tiles © Esri, Maxar, Earthstar Geographics',
    },
    'esri-labels': {
      type: 'raster',
      tiles: [
        'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
    },
    'terrain-dem': {
      type: 'raster-dem',
      tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
      encoding: 'terrarium',
      tileSize: 256,
      maxzoom: 15,
      attribution: 'Elevation © AWS Open Data Terrain Tiles',
    },
    'hillshade-dem': {
      type: 'raster-dem',
      tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
      encoding: 'terrarium',
      tileSize: 256,
      maxzoom: 15,
    },
  },
  terrain: { source: 'terrain-dem', exaggeration: 1.6 },
  sky: {
    'sky-color': '#DFD6C7',
    'sky-horizon-blend': 0.5,
    'horizon-color': '#F5F0E6',
    'horizon-fog-blend': 0.45,
    'fog-color': '#E8DEC9',
    'fog-ground-blend': 0.3,
    'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 4, 0.72, 14, 0.3],
  },
  layers: [
    { id: 'bg-basalt', type: 'background', paint: { 'background-color': '#1D1A16' } },
    { id: 'esri-imagery-layer', type: 'raster', source: 'esri-imagery', minzoom: 0, maxzoom: 22 },
    {
      id: 'terrain-hillshade',
      type: 'hillshade',
      source: 'hillshade-dem',
      paint: {
        'hillshade-exaggeration': 0.42,
        'hillshade-shadow-color': '#1D1A16',
        'hillshade-highlight-color': '#F5F0E6',
        'hillshade-accent-color': '#9A7B4F',
      },
    },
    { id: 'esri-labels-layer', type: 'raster', source: 'esri-labels', paint: { 'raster-opacity': 0.85 } },
  ],
}
