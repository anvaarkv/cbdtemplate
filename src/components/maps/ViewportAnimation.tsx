import mapboxgl, { LngLatLike } from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const ViewportAnimation = () => {
  const mapContainer = useRef<null | HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (map.current) return // initialize map only once
    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLDivElement,
      style: 'mapbox://styles/mapbox/streets-v12',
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

    const placeArr = [
      [-95.29, 29.73],
      [-98.49, 29.42],
      [-96.79, 32.77],
      [-97.74, 30.27],
      [-97.33, 32.75],
      [90.34, 25.12]
    ]
    const placeList = document.getElementById('places') as HTMLDivElement
    const placeInputs = placeList.getElementsByTagName('input')

    function switchPosition(layer: any) {
      const layerId = layer.target.id
      map.current!.easeTo({
        center: placeArr[Number(layerId)] as LngLatLike,
        zoom: 9,
        duration: 2000,
        easing(t) {
          return t
        }
      })
      map.current!.setProjection('mercator')
    }

    for (let i = 0; i < placeInputs.length; i++) {
      placeInputs[i].onclick = switchPosition
    }
  })
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Viewport Animation</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
        <div id="places" className="absolute right-6 top-6 rounded-lg bg-neutral-0 p-3 dark:bg-neutral-904 sm:p-4 lg:p-6">
          <div className="flex flex-col gap-3">
            <div className="custom-radio">
              <input type="radio" id="0" name="theme" defaultChecked />
              <label htmlFor="0" className="primary !text-neutral-700 dark:!text-neutral-20">
                Houston
              </label>
            </div>
            <div className="custom-radio">
              <input type="radio" id="1" name="theme" />
              <label htmlFor="1" className="primary !text-neutral-700 dark:!text-neutral-20">
                San Antonio
              </label>
            </div>
            <div className="custom-radio">
              <input type="radio" id="2" name="theme" />
              <label htmlFor="2" className="primary !text-neutral-700 dark:!text-neutral-20">
                Dallas
              </label>
            </div>
            <div className="custom-radio">
              <input type="radio" id="3" name="theme" />
              <label htmlFor="3" className="primary !text-neutral-700 dark:!text-neutral-20">
                Austin
              </label>
            </div>
            <div className="custom-radio">
              <input type="radio" id="4" name="theme" />
              <label htmlFor="4" className="primary !text-neutral-700 dark:!text-neutral-20">
                Fort Worth
              </label>
            </div>
            <div className="custom-radio">
              <input type="radio" id="5" name="theme" />
              <label htmlFor="5" className="primary !text-neutral-700 dark:!text-neutral-20">
                Haluaghat
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewportAnimation
