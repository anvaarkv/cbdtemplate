import mapboxgl from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const Geojson = () => {
  const mapContainer = useRef<null | HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (map.current) return // initialize map only once
    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLDivElement,
      style: 'mapbox://styles/mapbox/dark-v11',
      zoom: 3,
      projection: {
        name: 'mercator'
      },
      center: [4.18, 1.7],
      attributionControl: false
    })
    map.current && map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
    map.current && map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left')
    map.current && map.current.addControl(new mapboxgl.GeolocateControl(), 'top-left')

    const radius = 20
    const pointOnCircle = (angle: number): GeoJSON.Feature<GeoJSON.Point> => {
      const radius = 1 // Set the radius
      const coordinates = [Math.cos(angle) * radius, Math.sin(angle) * radius]

      return {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: coordinates as [number, number]
        },
        properties: {}
      }
    }

    map.current &&
      map.current.on('load', () => {
        // Add a source and layer displaying a point which will be animated in a circle.
        map.current!.addSource('point', {
          type: 'geojson',
          data: pointOnCircle(0)
        })
        map.current!.addLayer({
          id: 'point',
          source: 'point',
          type: 'circle',
          paint: {
            'circle-radius': 10,
            'circle-color': '#FF5630'
          }
        })
        map.current!.on('click', (e) => {
          console.log(`A click event has occurred at ${e.lngLat}`)
        })
        function animateMarker(timestamp: number) {
          const source = map.current!.getSource('point') as mapboxgl.GeoJSONSource
          source.setData(pointOnCircle(timestamp / 1000))
          requestAnimationFrame(animateMarker)
        }
        animateMarker(0)
      })
  })

  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Geojson Animation</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
      </div>
    </div>
  )
}

export default Geojson
