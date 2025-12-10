import Hero from '@/components/dashboards/music/Hero'
import MostPopular from '@/components/dashboards/music/MostPopular'
import RecentPlayer from '@/components/dashboards/music/RecentPlayer'
import Recommended from '@/components/dashboards/music/Recommended'
import SpecialMusic from '@/components/dashboards/music/SpecialMusic'
import TopArtists from '@/components/dashboards/music/TopArtists'
import TopPlaylist from '@/components/dashboards/music/TopPlaylist'

const Music = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <div className="col-span-12 lg:col-span-7 xxl:col-span-8 space-y-4 xxl:space-y-6">
        <Hero />
        <TopArtists />
        <SpecialMusic />
      </div>
      <RecentPlayer />
      <Recommended />
      <TopPlaylist />
      <MostPopular />
    </div>
  )
}

export default Music
