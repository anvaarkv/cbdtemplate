import mapboxgl from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const HighlightByFilter = () => {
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
      center: [-110, 32],
      attributionControl: false
    })
    map.current && map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
    map.current && map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left')
    map.current && map.current.addControl(new mapboxgl.GeolocateControl(), 'top-left')
  })

  const overlay = document.getElementById('map-overlay') as HTMLDivElement

  // Create a popup, but don't add it to the map yet.
  const popup = new mapboxgl.Popup({
    closeButton: false
  })

  // Because features come from tiled vector data,
  // feature geometries may be split
  // or duplicated across tile boundaries.
  // As a result, features may appear
  // multiple times in query results.
  function getUniqueFeatures(features: any, comparatorProperty: any) {
    const uniqueIds = new Set()
    const uniqueFeatures = []
    for (const feature of features) {
      const id = feature.properties[comparatorProperty]
      if (!uniqueIds.has(id)) {
        uniqueIds.add(id)
        uniqueFeatures.push(feature)
      }
    }
    return uniqueFeatures
  }

  map.current &&
    map.current.on('load', () => {
      map.current!.addSource('counties', {
        type: 'vector',
        url: 'mapbox://mapbox.82pkq93d'
      })
      map.current!.addLayer(
        {
          id: 'counties',
          type: 'fill',
          source: 'counties',
          'source-layer': 'original',
          paint: {
            'fill-outline-color': 'rgba(0,0,0,0.1)',
            'fill-color': 'rgba(0,0,0,0.1)'
          }
        },
        // Place polygons under labels, roads and buildings.
        'building'
      )
      map.current!.addLayer(
        {
          id: 'counties-highlighted',
          type: 'fill',
          source: 'counties',
          'source-layer': 'original',
          paint: {
            'fill-outline-color': '#FF5630',
            'fill-color': '#FF5630',
            'fill-opacity': 0.75
          },
          filter: ['in', 'COUNTY', '']
        },
        // Place polygons under labels, roads and buildings.
        'building'
      )

      map.current!.on('mousemove', 'counties', (e: any) => {
        // Change the cursor style as a UI indicator.
        map.current!.getCanvas().style.cursor = 'pointer'

        // Use the first found feature.
        const feature = e.features[0]
        const relatedCounties = map.current!.querySourceFeatures('counties', {
          sourceLayer: 'original',
          filter: ['in', 'COUNTY', feature.properties.COUNTY]
        })

        // Remove duplicates by checking for matching FIPS county ID.
        const uniqueCounties = getUniqueFeatures(relatedCounties, 'FIPS')

        // Total the populations of all features.
        const populationSum = uniqueCounties.reduce((memo, feature) => {
          return memo + feature.properties.population
        }, 0)

        // Render found features in an overlay.
        const title = document.createElement('strong')
        title.textContent = feature.properties.COUNTY + ' (' + uniqueCounties.length + ' found)'

        const population = document.createElement('div')
        population.textContent = 'Total population: ' + populationSum.toLocaleString()

        overlay.innerHTML = ''
        overlay.style.display = 'block'

        overlay.appendChild(title)
        overlay.appendChild(population)

        // Add features with the same county name
        // to the highlighted layer.
        map.current!.setFilter('counties-highlighted', ['in', 'COUNTY', feature.properties.COUNTY])

        // Display a popup with the name of the county.
        popup.setLngLat(e.lngLat).setText(feature.properties.COUNTY).addTo(map.current!)
      })

      map.current!.on('mouseleave', 'counties', () => {
        map.current!.getCanvas().style.cursor = ''
        popup.remove()
        map.current!.setFilter('counties-highlighted', ['in', 'COUNTY', ''])
        overlay.style.display = 'none'
      })
    })
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Hightlight By Filter</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
        <div id="map-overlay" className="map-overlay absolute bottom-2.5 right-2.5 hidden w-1/4 rounded bg-neutral-0 p-2.5"></div>
      </div>
    </div>
  )
}

export default HighlightByFilter
