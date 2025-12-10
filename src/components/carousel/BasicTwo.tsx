import { useEffect, useRef, useState } from 'react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react'

const BasicTwo = () => {
  const [index, setIndex] = useState(1)
  const [length, slidesLength] = useState(0)
  const swiperRef = useRef<SwiperRef | null>(null)
  useEffect(() => {
    if (swiperRef.current && swiperRef.current?.swiper) {
      slidesLength(swiperRef.current?.swiper?.slides?.length)
    }
  }, [length])
  return (
    <div className="col-span-12 md:col-span-6">
      <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8 border border-neutral-30 dark:border-neutral-500">
        <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Carousel Basic 2</h4>
        <Swiper
          ref={swiperRef}
          slidesPerView={1}
          loop={true}
          autoplay={true}
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: '.basic-two-prev',
            nextEl: '.basic-two-next'
          }}
          onInit={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          onSlideChange={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          dir="ltr"
          className="swiper basic-two relative rounded-xl"
        >
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-1.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6">
              <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
              <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-2.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6">
              <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
              <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-3.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6">
              <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
              <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-4.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6">
              <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
              <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
            </div>
          </SwiperSlide>

          <div className="absolute right-3 bottom-32 h-9 w-20 md:h-12 md:w-28 items-center justify-center rounded-lg border bg-neutral-900 bg-opacity-50 border-neutral-100 flex gap-2 z-[3]">
            <button className="basic-two-prev">
              <i className="las la-angle-left text-lg text-neutral-0"></i>
            </button>
            <div className="basic-two-pagination text-neutral-0">
              {index + 1}/{length}
            </div>
            <button className="basic-two-next">
              <i className="las la-angle-right text-lg text-neutral-0"></i>
            </button>
          </div>
        </Swiper>
      </div>
    </div>
  )
}

export default BasicTwo
