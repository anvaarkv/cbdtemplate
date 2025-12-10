import { useEffect, useRef, useState } from 'react'
import { type Swiper as SwiperType } from 'swiper'
import { Autoplay, Navigation, Thumbs } from 'swiper/modules'
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react'
const ThumbSwiperItem = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null)
  const swiperRef = useRef<SwiperRef | null>(null)
  const [index, setIndex] = useState(1)
  const [length, setLength] = useState(0)
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      setLength(swiperRef.current.swiper.slides.length)
    }
  }, [])
  return (
    <div className="col-span-12">
      <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8 border border-neutral-30 dark:border-neutral-500">
        <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Carousel Thumbnail</h4>
        <Swiper
          ref={swiperRef}
          slidesPerView={1}
          loop={true}
          autoplay={true}
          modules={[Autoplay, Navigation, Thumbs]}
          navigation={{
            prevEl: '.thumb-prev',
            nextEl: '.thumb-next'
          }}
          onInit={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          onSlideChange={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          dir="ltr"
          className="swiper relative rounded-xl"
        >
          <SwiperSlide className="swiper-slide rounded-xl">
            <img className="w-full rounded-xl min-h-[250px] object-cover object-center" src="/images/carousel/thumb-1.png" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl">
            <img className="w-full rounded-xl min-h-[250px] object-cover object-center" src="/images/carousel/thumb-2.png" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl">
            <img className="w-full rounded-xl min-h-[250px] object-cover object-center" src="/images/carousel/thumb-3.png" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl">
            <img className="w-full rounded-xl min-h-[250px] object-cover object-center" src="/images/carousel/thumb-4.png" />
          </SwiperSlide>
          <div className="absolute right-3 bottom-3 h-9 w-20 md:h-12 md:w-28 items-center justify-center rounded-lg border bg-neutral-900 bg-opacity-50 border-neutral-100 flex gap-2 z-[3]">
            <button className="thumb-prev">
              <i className="las la-angle-left text-lg text-neutral-0"></i>
            </button>
            <div className="thumb-pagination text-neutral-0">
              {index + 1}/{length}
            </div>
            <button className="thumb-next">
              <i className="las la-angle-right text-lg text-neutral-0"></i>
            </button>
          </div>
        </Swiper>
        <div className="flex justify-center">
          <Swiper modules={[Thumbs]} onSwiper={setThumbsSwiper} spaceBetween={10} slidesPerView={4} freeMode={true} watchSlidesProgress={true} dir="ltr" className="swiper thumbswiper2 mt-6">
            <SwiperSlide className="swiper-slide !size-14 md:!size-28 cursor-pointer rounded-lg">
              <img className="w-full h-full rounded-lg object-center object-cover" src="/images/carousel/thumb-1.png" />
            </SwiperSlide>
            <SwiperSlide className="swiper-slide !size-14 md:!size-28 cursor-pointer rounded-lg">
              <img className="w-full h-full rounded-lg object-center object-cover" src="/images/carousel/thumb-2.png" />
            </SwiperSlide>
            <SwiperSlide className="swiper-slide !size-14 md:!size-28 cursor-pointer rounded-lg">
              <img className="w-full h-full rounded-lg object-center object-cover" src="/images/carousel/thumb-3.png" />
            </SwiperSlide>
            <SwiperSlide className="swiper-slide !size-14 md:!size-28 cursor-pointer rounded-lg">
              <img className="w-full h-full rounded-lg object-center object-cover" src="/images/carousel/thumb-4.png" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  )
}

export default ThumbSwiperItem
