import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const heroSlides = [
  {
    image: '/images/music-hero-1.png',
    title: 'Where Harmony and Passion Meet',
    description: 'Connect with fellow music enthusiasts and professionals. Share your passion.'
  },
  {
    image: '/images/music-hero-2.png',
    title: 'Feel the Rhythm, Live the Music',
    description: 'Experience the pulse of the music scene with live event updates, concert reviews'
  },
  {
    image: '/images/music-hero-3.png',
    title: 'Experience the Magic of Music',
    description: 'Discover the enchanting world of music with our curated playlists, artist spotlights'
  },
  {
    image: '/images/music-hero-4.png',
    title: 'Unleash Your Inner Musical Talent',
    description: 'Join our community of passionate musicians and enhance your skills with expert tutorials'
  },
  {
    image: '/images/music-hero-5.png',
    title: 'Creating Beautiful Moments with Music',
    description: "Let music be the soundtrack to your life's most memorable moments."
  }
]

const Hero = () => {
  return (
    <div dir="ltr" className="relative">
      <Swiper
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false
        }}
        pagination={{
          el: '.music-hero-pagination',
          clickable: true
        }}
        modules={[Autoplay, Pagination]}
        className="swiper music-hero-slider"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="music-hero" style={{ backgroundImage: `url(${slide.image})` }}>
              <div className="max-w-md relative z-[3] py-8 sm:py-10">
                <h2 className="mb-3 xxl:mb-6 leading-tight text-white">{slide.title}</h2>
                <p className="mb-6 xl:mb-8 l-text text-white">{slide.description}</p>
                <div className="flex gap-4 items-center">
                  <a href="#" className="btn-primary">
                    <i className="la la-music"></i>Listen Now
                  </a>
                  <button className="bg-warning-300 rounded-full text-neutral-700 size-10 f-center">
                    <i className="lar la-heart"></i>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="music-hero-pagination"></div>
    </div>
  )
}

export default Hero
