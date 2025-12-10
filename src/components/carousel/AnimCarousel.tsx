import { useEffect, useRef, useState } from 'react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react'

const AnimCarousel = () => {
  const [index, setIndex] = useState(1)
  const [length, slidesLength] = useState(0)
  const swiperRef = useRef<SwiperRef | null>(null)
  useEffect(() => {
    if (swiperRef.current && swiperRef.current?.swiper) {
      slidesLength(swiperRef.current?.swiper?.slides?.length)
    }
  }, [length])
  return (
    <div className="col-span-12">
      <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8 border border-neutral-30 dark:border-neutral-500">
        <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Carousel Animation</h4>
        <Swiper
          ref={swiperRef}
          loop={true}
          autoplay={true}
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: '.animation-carousel-prev',
            nextEl: '.animation-carousel-next'
          }}
          onInit={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          onSlideChange={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          dir="ltr"
          className="swiper animation-carousel relative rounded-xl"
        >
          <SwiperSlide className="centered-slide-overlay rounded-xl">
            <img className="rounded-xl min-h-[350px] w-full object-cover object-center" src="/images/carousel/thumb-1.png" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3] lg:px-12 lg:pb-10">
              <div className="max-w-3xl">
                <h2 className="text-neutral-0 mb-4 lg:mb-6">Finding Harmony in Nature's Rhythms</h2>
                <p className="l-text mb-6 lg:mb-8 text-neutral-0">Nature has long been recognized as a source of healing and renewal for both body and mind. Whether it's the therapeutic effects of a leisurely hike through...</p>
              </div>
              <a href="#" className="btn-primary">
                View More <i className="las la-arrow-right"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay rounded-xl">
            <img className="rounded-xl min-h-[350px] w-full object-cover object-center" src="/images/carousel/thumb-2.png" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3] lg:px-12 lg:pb-10">
              <div className="max-w-3xl">
                <h2 className="text-neutral-0 mb-4 lg:mb-6">The Healing Power of Nature's Bounty</h2>
                <p className="l-text mb-6 lg:mb-8 text-neutral-0">Nature has long been recognized as a source of healing and renewal for both body and mind. Whether it's the therapeutic effects of a leisurely hike through...</p>
              </div>
              <a href="#" className="btn-primary">
                View More <i className="las la-arrow-right"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay rounded-xl">
            <img className="rounded-xl min-h-[350px] w-full object-cover object-center" src="/images/carousel/thumb-3.png" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3] lg:px-12 lg:pb-10">
              <div className="max-w-3xl">
                <h2 className="text-neutral-0 mb-4 lg:mb-6">Finding Harmony in Nature's Rhythms</h2>
                <p className="l-text mb-6 lg:mb-8 text-neutral-0">Nature has long been recognized as a source of healing and renewal for both body and mind. Whether it's the therapeutic effects of a leisurely hike through...</p>
              </div>
              <a href="#" className="btn-primary">
                View More <i className="las la-arrow-right"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay rounded-xl">
            <img className="rounded-xl min-h-[350px] w-full object-cover object-center" src="/images/carousel/thumb-4.png" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3] lg:px-12 lg:pb-10">
              <div className="max-w-3xl">
                <h2 className="text-neutral-0 mb-4 lg:mb-6">The Healing Power of Nature's Bounty</h2>
                <p className="l-text mb-6 lg:mb-8 text-neutral-0">Nature has long been recognized as a source of healing and renewal for both body and mind. Whether it's the therapeutic effects of a leisurely hike through...</p>
              </div>
              <a href="#" className="btn-primary">
                View More <i className="las la-arrow-right"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="centered-slide-overlay rounded-xl">
            <img className="rounded-xl min-h-[350px] w-full object-cover object-center" src="/images/carousel/thumb-1.png" />
            <div className="absolute bottom-0 px-5 pb-5 z-[3] lg:px-12 lg:pb-10">
              <div className="max-w-3xl">
                <h2 className="text-neutral-0 mb-4 lg:mb-6">Finding Harmony in Nature's Rhythms</h2>
                <p className="l-text mb-6 lg:mb-8 text-neutral-0">Nature has long been recognized as a source of healing and renewal for both body and mind. Whether it's the therapeutic effects of a leisurely hike through...</p>
              </div>
              <a href="#" className="btn-primary">
                View More <i className="las la-arrow-right"></i>
              </a>
            </div>
          </SwiperSlide>

          <div className="absolute right-3 bottom-3 h-9 w-20 md:h-12 md:w-28 items-center justify-center rounded-full border bg-neutral-900 bg-opacity-50 border-neutral-100 flex gap-2 z-[3]">
            <button className="animation-carousel-prev">
              <i className="las la-angle-left text-lg text-neutral-0"></i>
            </button>
            <div className="animation-carousel-pagination text-neutral-0">
              {index + 1}/{length}
            </div>
            <button className="animation-carousel-next">
              <i className="las la-angle-right text-lg text-neutral-0"></i>
            </button>
          </div>
        </Swiper>
      </div>
    </div>
  )
}

export default AnimCarousel
