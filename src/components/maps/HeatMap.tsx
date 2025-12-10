import mapboxgl from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const HeatMap = () => {
  const mapContainer = useRef<null | HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (map.current) return // initialize map only once
    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLDivElement,
      style: 'mapbox://styles/mapbox/light-v11',
      zoom: 3,
      projection: {
        name: 'mercator'
      },
      center: [-120, 50],
      attributionControl: false
    })

    map.current && map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
    map.current && map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left')
    map.current && map.current.addControl(new mapboxgl.GeolocateControl(), 'top-left')

    map.current &&
      map.current.on('load', () => {
        // Add a geojson point source.
        // Heatmap layers also work with a vector tile source.
        map.current!.addSource('earthquakes', {
          type: 'geojson',
          data: 'https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson'
        })

        map.current!.addLayer(
          {
            id: 'earthquakes-heat',
            type: 'heatmap',
            source: 'earthquakes',
            maxzoom: 9,
            paint: {
              // Increase the heatmap weight based on frequency and property magnitude
              'heatmap-weight': ['interpolate', ['linear'], ['get', 'mag'], 0, 0, 6, 1],
              // Increase the heatmap color weight weight by zoom level
              // heatmap-intensity is a multiplier on top of heatmap-weight
              'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 1, 9, 3],
              // to create a blur-like effect.
              'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(33,102,172,0)', 0.2, 'rgb(103,169,207)', 0.4, 'rgb(209,229,240)', 0.6, 'rgb(253,219,199)', 0.8, 'rgb(239,138,98)', 1, 'rgb(178,24,43)'],
              // Adjust the heatmap radius by zoom level
              'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 2, 9, 20],
              // Transition from heatmap to circle layer by zoom level
              'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 7, 1, 9, 0]
            }
          },
          'waterway-label'
        )

        map.current!.addLayer(
          {
            id: 'earthquakes-point',
            type: 'circle',
            source: 'earthquakes',
            minzoom: 7,
            paint: {
              // Size circle radius by earthquake magnitude and zoom level
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 7, ['interpolate', ['linear'], ['get', 'mag'], 1, 1, 6, 4], 16, ['interpolate', ['linear'], ['get', 'mag'], 1, 5, 6, 50]],
              // Color circle by earthquake magnitude
              'circle-color': ['interpolate', ['linear'], ['get', 'mag'], 1, 'rgba(33,102,172,0)', 2, 'rgb(103,169,207)', 3, 'rgb(209,229,240)', 4, 'rgb(253,219,199)', 5, 'rgb(239,138,98)', 6, 'rgb(178,24,43)'],
              'circle-stroke-color': 'white',
              'circle-stroke-width': 1,
              // Transition from heatmap to circle layer by zoom level
              'circle-opacity': ['interpolate', ['linear'], ['zoom'], 7, 0, 8, 1]
            }
          },
          'waterway-label'
        )
      })
  })
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Heatmap</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
      </div>
    </div>
  )
}

export default HeatMap
