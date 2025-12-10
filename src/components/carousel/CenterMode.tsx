import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const CenterMode = () => {
  return (
    <div className="col-span-12">
      <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8 border border-neutral-30 dark:border-neutral-500">
        <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Carousel Center Mode</h4>
        <Swiper
          slidesPerView={1}
          loop={true}
          autoplay={true}
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: '.center-mode-prev',
            nextEl: '.center-mode-next'
          }}
          centeredSlides={true}
          breakpoints={{
            460: {
              slidesPerView: 1.4,
              spaceBetween: 20
            },
            640: {
              slidesPerView: 1.8,
              spaceBetween: 20
            },
            768: {
              slidesPerView: 2.2,
              spaceBetween: 24
            },
            1024: {
              slidesPerView: 3.5,
              spaceBetween: 24
            },
            1400: {
              slidesPerView: 4.2,
              spaceBetween: 24
            }
          }}
          dir="ltr"
          className="swiper center-mode-carousel relative rounded-xl group"
        >
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-1.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">Nurturing the Soul in Nature's Embrace</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-2.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">Syncing with Nature: Exploring Harmonious Rhythms</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-3.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">Embracing Nature's Melodies: Finding Harmony Within</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-4.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">In Tune with the Earth: Embracing Natural Harmony</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-1.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">Nurturing the Soul in Nature's Embrace</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-2.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">Dancing with the Elements: Harmonious Living in Nature</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay">
            <img src="/images/carousel/center-mode-3.png" alt="carousel-1" className="w-full rounded-xl" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3]">
              <h5 className="text-neutral-0 mb-4">Nurturing the Soul in Nature's Embrace</h5>
              <a href="#" className="text-neutral-0 flex items-center gap-1 font-semibold">
                <span>Learn More</span> <i className="las la-arrow-right"></i>{' '}
              </a>
            </div>
          </SwiperSlide>

          <button className="center-mode-prev opacity-0 group-hover:opacity-100 z-[3] bg-neutral-900 bg-opacity-50 border border-neutral-100 hover:border-primary-300 rounded-full size-10 flex items-center justify-center text-neutral-0 hover:bg-primary-300 hover:text-neutral-0 duration-300 left-6 absolute top-1/2 -translate-y-1/2">
            <i className="las la-angle-left text-lg text-neutral-0"></i>
          </button>
          <button className="center-mode-next opacity-0 group-hover:opacity-100 z-[3] bg-neutral-900 bg-opacity-50 border border-neutral-100 hover:border-primary-300 rounded-full size-10 flex items-center justify-center text-neutral-0 hover:bg-primary-300 hover:text-neutral-0 duration-300 right-6 absolute top-1/2 -translate-y-1/2">
            <i className="las la-angle-right text-lg text-neutral-0"></i>
          </button>
        </Swiper>
      </div>
    </div>
  )
}

export default CenterMode
