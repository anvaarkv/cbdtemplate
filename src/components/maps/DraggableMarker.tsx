import mapboxgl from 'mapbox-gl'
import { useEffect, useRef, useState } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

const DraggableMarker = () => {
  const [dragStart, setDragStart] = useState([0, 0])
  const [onDrag, setOnDrag] = useState([0, 0])
  const [dragEnd, setDragEnd] = useState([0, 0])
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

    const markerDraggable = new mapboxgl.Marker({ draggable: true }).setLngLat([-115, 34]).addTo(map.current)
    function onDragStart() {
      const lngLat = markerDraggable.getLngLat()
      setDragStart([lngLat.lng, lngLat.lat])
    }
    function onDrag() {
      const lngLat = markerDraggable.getLngLat()
      setOnDrag([lngLat.lng, lngLat.lat])
    }
    function onDragEnd() {
      const lngLat = markerDraggable.getLngLat()
      setDragEnd([lngLat.lng, lngLat.lat])
    }

    markerDraggable.on('dragstart', onDragStart)
    markerDraggable.on('drag', onDrag)
    markerDraggable.on('dragend', onDragEnd)

    map.current && map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
    map.current && map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left')
    map.current && map.current.addControl(new mapboxgl.GeolocateControl(), 'top-left')
  })
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Draggable Markers</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
        <div className="absolute right-6 top-6 w-[250px] rounded-lg bg-neutral-0 p-4 shadow-xl dark:bg-neutral-904 lg:p-6">
          <p>
            onDragStart: {dragStart[0]} {dragStart[1]}
          </p>
          <p className="text-primary-300" id="ondragstart"></p>
          <p>
            onDrag: {onDrag[0]} {onDrag[1]}
          </p>
          <p className="text-primary-300" id="ondrag"></p>
          <p>
            onDragEnd: {dragEnd[0]} {dragEnd[1]}
          </p>
          <p className="text-primary-300" id="ondragend"></p>
        </div>
      </div>
    </div>
  )
}

export default DraggableMarker
