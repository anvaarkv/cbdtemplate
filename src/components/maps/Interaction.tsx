import mapboxgl from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
type MapInteractionMethod = 'dragPan' | 'boxZoom' | 'scrollZoom' | 'dragRotate' | 'keyboard' | 'doubleClickZoom' | 'touchZoomRotate' | 'touchPitch'
const Interaction = () => {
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
      center: [-103.5917, 40.6699],
      attributionControl: false
    })
    map.current.on('load', () => {
      map.current!.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
      map.current!.addControl(new mapboxgl.FullscreenControl(), 'top-left')
      map.current!.addControl(new mapboxgl.GeolocateControl(), 'top-left')
    })
    const listingGroup = document.getElementById('listing-group') as HTMLDivElement
    listingGroup.addEventListener('change', (e: any) => {
      if (e.target.type == 'number') {
        const handler = e.target.id
        console.log(e.target.value)
        if (handler == 'maxZoom') {
          map.current!.setMaxZoom(e.target.value)
        } else if (handler == 'minZoom') {
          map.current!.setMinZoom(e.target.value)
        } else if (handler == 'maxPitch') {
          map.current!.setMaxPitch(e.target.value)
        } else if (handler == 'minPitch') {
          map.current!.setMinPitch(e.target.value)
        }
      } else {
        const handler = e.target.id as MapInteractionMethod
        if (e.target.checked) {
          if (handler) {
            map.current![handler].enable()
          }
        } else {
          if (handler) {
            map.current![handler].disable()
          }
        }
      }
    })
  }, [])

  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Interaction</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
        <nav id="listing-group" className="listing-group absolute right-1.5 top-1.5 flex w-[265px] flex-col gap-2 rounded-lg bg-neutral-0 p-3 shadow-xl dark:bg-neutral-904 sm:p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <label htmlFor="minZoom" className="m-text whitespace-nowrap">
              Min Zoom
            </label>
            <input id="minZoom" value={0} className="w-8 rounded-md border border-neutral-30 bg-neutral-20 px-1 text-sm dark:border-neutral-500 dark:bg-neutral-903" type="number" />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="maxZoom" className="m-text whitespace-nowrap">
              Max Zoom
            </label>
            <input id="maxZoom" value={20} className="w-8 rounded-md border border-neutral-30 bg-neutral-20 px-1 text-sm dark:border-neutral-500 dark:bg-neutral-903" type="number" />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="minPitch" className="m-text whitespace-nowrap">
              Min Pitch
            </label>
            <input id="minPitch" value={0} className="w-8 rounded-md border border-neutral-30 bg-neutral-20 px-1 text-sm dark:border-neutral-500 dark:bg-neutral-903" type="number" />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="maxPitch" className="m-text whitespace-nowrap">
              Max Pitch
            </label>
            <input id="maxPitch" value={85} className="w-8 rounded-md border border-neutral-30 bg-neutral-20 px-1 text-sm dark:border-neutral-500 dark:bg-neutral-903" type="number" />
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Drag Pan</span>
            <label htmlFor="dragPan" className="switch flex justify-center">
              <input id="dragPan" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Box Zoom</span>
            <label htmlFor="boxZoom" className="switch flex justify-center">
              <input id="boxZoom" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Keyboard</span>
            <label htmlFor="keyboard" className="switch flex justify-center">
              <input id="keyboard" type="checkbox" />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Touch Zoom</span>
            <label htmlFor="touchZoom" className="switch flex justify-center">
              <input id="touchZoom" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Drag Rotate</span>
            <label htmlFor="dragRotate" className="switch flex justify-center">
              <input id="dragRotate" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Scroll Zoom</span>
            <label htmlFor="scrollZoom" className="switch flex justify-center">
              <input id="scrollZoom" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Touch Pitch</span>
            <label htmlFor="touchPitch" className="switch flex justify-center">
              <input id="touchPitch" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Touch Rotate</span>
            <label htmlFor="touchRotate" className="switch flex justify-center">
              <input id="touchRotate" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="m-text">Double Click Zoom</span>
            <label htmlFor="doubleClickZoom" className="switch flex justify-center">
              <input id="doubleClickZoom" type="checkbox" />
              <span className="inner primary"></span>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="m-text">Touch Zoom Rotate</span>
            <label htmlFor="touchZoomRotate" className="switch flex justify-center">
              <input id="touchZoomRotate" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default Interaction
