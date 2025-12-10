import VerticalOptions from '@/components/shared/VerticalOptions'
const songs = [
  { id: 1, title: 'Midnight Serenade', artist: 'Nocturnal Melodies', image: '/images/song-1.png' },
  { id: 2, title: 'Echoes of Eternity', artist: 'Timeless Tunes', image: '/images/song-2.png' },
  { id: 3, title: 'Dancing the Stars', artist: 'Celestial Rhythms', image: '/images/song-3.png' },
  { id: 4, title: 'Whispers in the Wind', artist: 'Breezy Ballads', image: '/images/song-4.png' },
  { id: 5, title: 'Electric Dreams', artist: 'Synthwave Chronicles', image: '/images/song-5.png' },
  { id: 6, title: 'Golden Horizons', artist: 'unset Symphony', image: '/images/song-6.png' },
  { id: 7, title: 'Midnight Serenade', artist: 'Nocturnal Melodies', image: '/images/song-1.png' }
]
const RecentPlayer = () => {
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <div className="bb-dashed-n30 flex justify-between items-center">
        <h4>Recent Player</h4>
        <a className="flex items-center gap-2 text-primary-300 h6" href="#">
          See All <i className="las la-arrow-right"></i>
        </a>
      </div>
      <img src="/images/recent-player.png" className="rounded-xl mb-6" alt="" />
      <div className="mb-6 flex justify-between items-start">
        <div>
          <p className="l-text font-semibold mb-2">Back OF Top Song</p>
          <p className="s-text">Music</p>
        </div>
        <button className="text-error-300 text-xl">
          <i className="lar la-heart"></i>
        </button>
      </div>
      <div className="mb-6">
        <div className="bg-primary-75 w-full h-1 rounded-full mb-2">
          <div className="bg-primary-300 h-1 w-[80%] rounded-s-full"></div>
        </div>
        <div className="flex justify-between">
          <span>00:00</span>
          <span>-09:00</span>
        </div>
      </div>
      <div className="bb-dashed-primary xl:mb-8 xxl:pb-10 f-center gap-4 xxxl:gap-7">
        <button className="text-lg xxl:text-xl 4xl:text-3xl">
          <i className="las la-cog"></i>
        </button>
        <button className="text-lg xxl:text-xl 4xl:text-3xl">
          <i className="las la-random"></i>
        </button>
        <button className="text-lg xxl:text-xl 4xl:text-3xl">
          <i className="las la-angle-double-left"></i>
        </button>
        <button className="bg-primary-300 f-center size-10 xxl:size-14 text-neutral-0 text-lg xl:text-xl 4xl:text-3xl rounded-full">
          <i className="las la-play"></i>
        </button>
        <button className="text-lg xxl:text-xl 4xl:text-3xl">
          <i className="las la-angle-double-right"></i>
        </button>
        <button className="text-lg xxl:text-xl 4xl:text-3xl">
          <i className="las la-volume-up"></i>
        </button>
        <button className="text-lg xxl:text-xl 4xl:text-3xl">
          <i className="las la-redo-alt"></i>
        </button>
      </div>
      <div>
        <p className="l-text font-medium mb-4 xxl:mb-8">More Songs</p>
        <div className="space-y-5 xxl:space-y-7">
          {songs.map((song) => (
            <div key={song.id} className="flex justify-between items-center">
              <a href="#" className="flex items-center gap-4 xxl:gap-6">
                <img src={song.image} className="rounded-lg" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">{song.title}</p>
                  <span className="s-text">{song.artist}</span>
                </div>
              </a>
              <VerticalOptions />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecentPlayer
