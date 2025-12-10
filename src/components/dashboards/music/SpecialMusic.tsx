import { useState } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const specialMusicData = [
  {
    id: 1,
    title: 'Midnight Serenade',
    artist: 'Nocturnal Melodies',
    image: '/images/special-music-1.png'
  },
  {
    id: 2,
    title: 'Electric Dreams',
    artist: 'Nocturnal Melodies',
    image: '/images/special-music-2.png'
  },
  {
    id: 3,
    title: 'Echoes of Eternity',
    artist: 'Nocturnal Melodies',
    image: '/images/special-music-3.png'
  },
  {
    id: 4,
    title: 'Midnight Serenade',
    artist: 'Nocturnal Melodies',
    image: '/images/special-music-1.png'
  },
  {
    id: 5,
    title: 'Echoes of Eternity',
    artist: 'Nocturnal Melodies',
    image: '/images/special-music-2.png'
  }
]
const MusicItem = ({ title, artist, image }: { title: string; artist: string; image: string }) => {
  const [isFavorite, setIsFavorite] = useState(false)
  return (
    <div className="bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 rounded-xl p-3 group">
      <div className="relative mb-4 xxl:mb-6 overflow-hidden rounded-xl">
        <img src={image} className="rounded-xl w-full" alt={title} />
        <button className="absolute size-10 f-center z-[2] text-neutral-0 rounded-full bg-primary-300 text-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <i className="las la-play"></i>
        </button>
      </div>
      <div className="px-2 xl:px-4 pb-2 xl:pb-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="xl-text font-medium mb-2">{title}</p>
            <p className="s-text">{artist}</p>
          </div>
          <button onClick={() => setIsFavorite(!isFavorite)} className="text-error-300 text-xl">
            <i className={`${isFavorite ? 'las la-heart' : 'lar la-heart'}`}></i>
          </button>
        </div>
      </div>
    </div>
  )
}
const SpecialMusic = () => {
  const [isFavorite, setIsFavorite] = useState(false)
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 bb-dashed-n30">
        <h4>Special Music</h4>
        <div className="flex gap-4">
          <button className="music-prev size-10 text-xl f-center text-primary-300 border border-primary-300 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300">
            <i className="las la-angle-left"></i>
          </button>
          <button className="music-next size-10 text-xl f-center text-primary-300 border border-primary-300 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300">
            <i className="las la-angle-right"></i>
          </button>
        </div>
      </div>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView="auto"
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false
        }}
        navigation={{
          nextEl: '.music-next',
          prevEl: '.music-prev'
        }}
        pagination={{
          el: '.special-music-pagination',
          clickable: true
        }}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 24
          },
          1600: {
            slidesPerView: 3,
            spaceBetween: 24
          }
        }}
        className="swiper special-music-slider"
      >
        {specialMusicData.map((music) => (
          <SwiperSlide key={music.id} className="swiper-slide">
            <MusicItem {...music} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="special-music-pagination flex justify-center mt-4 xxl:mt-6"></div>
    </div>
  )
}

export default SpecialMusic
