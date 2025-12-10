import mapboxgl from 'mapbox-gl'
import { ChangeEvent, useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const mapStyles = [
  { id: 'streets-v12', label: 'Streets' },
  { id: 'outdoors-v12', label: 'Outdoors' },
  { id: 'light-v11', label: 'Light' },
  { id: 'dark-v11', label: 'Dark' },
  { id: 'satellite-v9', label: 'Satellite' },
  { id: 'satellite-streets-v12', label: 'Satellite Streets' }
]
const ChangeTheme = () => {
  const mapContainer = useRef<null | HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (map.current) return // initialize map only once
    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLDivElement,
      style: 'mapbox://styles/mapbox/streets-v9',
      zoom: 3,
      center: [-97, 39],
      attributionControl: false
    })
  })
  function handleStyleChange(layer: ChangeEvent<HTMLInputElement>) {
    const layerId = layer.target.id
    map.current!.setStyle('mapbox://styles/mapbox/' + layerId)
    map.current!.setProjection('mercator')
  }
  map.current && map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
  map.current && map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left')
  map.current && map.current.addControl(new mapboxgl.GeolocateControl(), 'top-left')
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Change Theme</h4>
      <div className="relative rounded-xl">
        <div ref={mapContainer} className="min-h-[500px] w-full !rounded-xl"></div>
        <div id="menu" className="absolute right-6 top-6 rounded-lg bg-neutral-0 p-3 dark:bg-neutral-904 sm:p-4 lg:p-6">
          <p className="l-text mb-4 border-b border-neutral-30 pb-4 font-medium dark:border-neutral-500">Select Theme</p>
          <div className="flex flex-col gap-3">
            {mapStyles.map((style) => (
              <div key={style.id} className="custom-radio">
                <input type="radio" id={style.id} name="theme" defaultChecked={style.id == 'streets-v12'} onChange={handleStyleChange} />
                <label htmlFor={style.id} className="primary !text-neutral-700 dark:!text-neutral-20">
                  {style.label}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChangeTheme
