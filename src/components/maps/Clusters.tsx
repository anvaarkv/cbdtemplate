import mapboxgl, { GeoJSONSource, MapMouseEvent } from 'mapbox-gl'
import { useEffect, useRef } from 'react'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
const handleClick = (map: mapboxgl.Map | null) => {
  if (!map) return

  map.on('click', 'clusters', (e: MapMouseEvent & { features?: mapboxgl.MapboxGeoJSONFeature[] }) => {
    if (!map) return

    const features =
      e.features ||
      map.queryRenderedFeatures(e.point, {
        layers: ['clusters']
      })

    if (!features || features.length === 0) return

    const clusterId = features[0].properties?.cluster_id
    if (typeof clusterId !== 'number') return

    const source = map.getSource('earthquakes') as GeoJSONSource
    if (!source) return

    source.getClusterExpansionZoom(clusterId, (err, zoom) => {
      if (err || typeof zoom !== 'number') return

      const geometry = features[0].geometry
      if (geometry.type !== 'Point') return

      map.easeTo({
        center: geometry.coordinates as mapboxgl.LngLatLike,
        zoom: zoom
      })
    })
  })
}

const Clusters = () => {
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

    map.current && map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-left')
    map.current && map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left')
    map.current && map.current.addControl(new mapboxgl.GeolocateControl(), 'top-left')

    map.current &&
      map.current.on('load', () => {
        // Add a new source from our GeoJSON data and
        // set the 'cluster' option to true. GL-JS will
        // add the point_count property to your source data.
        map.current &&
          map.current.addSource('earthquakes', {
            type: 'geojson',
            // Point to GeoJSON data. This example visualizes all M1.0+ earthquakes
            // from 12/22/15 to 1/21/16 as logged by USGS' Earthquake hazards program.
            data: 'https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson',
            cluster: true,
            clusterMaxZoom: 14, // Max zoom to cluster points on
            clusterRadius: 50 // Radius of each cluster when clustering points (defaults to 50)
          })

        map.current &&
          map.current.addLayer({
            id: 'clusters',
            type: 'circle',
            source: 'earthquakes',
            filter: ['has', 'point_count'],
            paint: {
              // Use step expressions (https://docs.mapbox.com/style-spec/reference/expressions/#step)
              // with three steps to implement three types of circles:
              //   * Blue, 20px circles when point count is less than 100
              //   * Yellow, 30px circles when point count is between 100 and 750
              //   * Pink, 40px circles when point count is greater than or equal to 750
              'circle-color': ['step', ['get', 'point_count'], '#00B8D9', 100, '#00A76F', 750, '#FFAB00'],
              'circle-radius': ['step', ['get', 'point_count'], 20, 100, 30, 750, 40]
            }
          })

        map.current &&
          map.current.addLayer({
            id: 'cluster-count',
            type: 'symbol',
            source: 'earthquakes',
            filter: ['has', 'point_count'],
            layout: {
              'text-field': ['get', 'point_count_abbreviated'],
              'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
              'text-size': 12
            }
          })

        map.current &&
          map.current.addLayer({
            id: 'unclustered-point',
            type: 'circle',
            source: 'earthquakes',
            filter: ['!', ['has', 'point_count']],
            paint: {
              'circle-color': '#11b4da',
              'circle-radius': 4,
              'circle-stroke-width': 1,
              'circle-stroke-color': '#fff'
            }
          })

        // inspect a cluster on click

        handleClick(map.current)
      })
  })
  return (
    <div className="n30-box">
      <h4 className="bb-dashed-n40">Clusters</h4>
      <div className="relative">
        <div ref={mapContainer} className="h-[500px] w-full rounded-xl"></div>
      </div>
    </div>
  )
}

export default Clusters
