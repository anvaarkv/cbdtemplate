import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'
const playlistItems = [
  { title: 'Midnight Serenade', artist: 'Nocturnal Melodies' },
  { title: 'Echoes of Eternity', artist: 'Timeless Tunes' },
  { title: 'Dancing the Stars', artist: 'Celestial Rhythms' },
  { title: 'Whispers in the Wind', artist: 'Breezy Ballads' },
  { title: 'Electric Dreams', artist: 'Synthwave Chronicles' },
  { title: 'Golden Horizons', artist: 'unset Symphony' },
  { title: 'Mystic Voyage', artist: 'Ethereal Journeys' },
  { title: 'Silent Reverie', artist: 'Tranquil Tunes' }
]
const MusicItem = ({ title, artist }: { title: string; artist: string }) => {
  const [isFavorite, setIsFavorite] = useState(false)
  return (
    <div className="flex justify-between items-center gap-2">
      <div className="flex items-center gap-4 xxxl:gap-6">
        <div className="size-14 rounded-lg bg-primary-5 border border-neutral-30 dark:border-neutral-500 f-center">
          <button className="size-10 rounded-full bg-primary-300 text-2xl text-neutral-0 f-center">
            <i className="las la-play"></i>
          </button>
        </div>
        <div>
          <p className="l-text font-medium mb-2">{title}</p>
          <span className="s-text">{artist}</span>
        </div>
      </div>
      <button onClick={() => setIsFavorite(!isFavorite)} className="text-error-300 text-2xl">
        <i className={`${isFavorite ? 'las la-heart' : 'lar la-heart'}`}></i>
      </button>
    </div>
  )
}
const TopPlaylist = () => {
  return (
    <div className="col-span-12 lg:col-span-6 xxxl:col-span-4 white-box">
      <div className="bb-dashed-primary flex justify-between items-center">
        <h4>Top Playlist</h4>
        <VerticalOptions />
      </div>
      <div className="space-y-5 xxl:space-y-8 bb-dashed-primary">
        {playlistItems.map((item, index) => (
          <MusicItem key={index} title={item.title} artist={item.artist} />
        ))}
      </div>
      <a href="#" className="text-primary-300 flex items-center gap-2 font-semibold">
        See All <i className="las la-arrow-right text-xl"></i>
      </a>
    </div>
  )
}

export default TopPlaylist
