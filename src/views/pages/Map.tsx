import ChangeTheme from '@/components/maps/ChangeTheme'
import Clusters from '@/components/maps/Clusters'
import DraggableMarker from '@/components/maps/DraggableMarker'
import Geojson from '@/components/maps/Geojson'
import HeatMap from '@/components/maps/HeatMap'
import HighlightByFilter from '@/components/maps/HighlightByFilter'
import Interaction from '@/components/maps/Interaction'
import MarkerAndPopup from '@/components/maps/MarkerAndPopup'
import ViewportAnimation from '@/components/maps/ViewportAnimation'
import BreadCrumb from '@/components/shared/BreadCrumb'
import 'mapbox-gl/dist/mapbox-gl.css'

const Map = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Maps" items={['Pages', 'Maps']} />
      {/* Maps */}

      <section className="white-box">
        <div className="space-y-6 xxl:space-y-8">
          <ChangeTheme />
          <MarkerAndPopup />
          <DraggableMarker />
          <Geojson />
          <Clusters />
          <Interaction />
          <ViewportAnimation />
          <HighlightByFilter />
          <HeatMap />
        </div>
      </section>
    </div>
  )
}

export default Map
