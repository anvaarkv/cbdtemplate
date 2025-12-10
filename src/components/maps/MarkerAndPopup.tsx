import mapboxgl from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const MarkerAndPopup = () => {
  const mapContainer = useRef<null | HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (map.current) return // initialize map only once
    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLDivElement,
      style: 'mapbox://styles/mapbox/light-v11',
      zoom: 4.5,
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
  map.current && new mapboxgl.Marker().setLngLat([-130, 24]).addTo(map.current!)
  map.current && new mapboxgl.Marker().setLngLat([-125, 28]).addTo(map.current!)
  map.current && new mapboxgl.Marker().setLngLat([-115, 30]).addTo(map.current!)
  map.current && new mapboxgl.Marker().setLngLat([-110, 28]).addTo(map.current!)
  map.current && new mapboxgl.Marker().setLngLat([-105, 32]).addTo(map.current!)
  map.current && new mapboxgl.Marker().setLngLat([-102, 31]).addTo(map.current!)
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Markers &amp; Popup</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
      </div>
    </div>
  )
}

export default MarkerAndPopup
