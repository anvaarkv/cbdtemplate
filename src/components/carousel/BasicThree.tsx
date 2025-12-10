import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const BasicThree = () => {
  return (
    <div className="col-span-12 md:col-span-6">
      <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8 border border-neutral-30 dark:border-neutral-500">
        <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Carousel Basic 3</h4>
        <Swiper
          slidesPerView={1}
          loop={true}
          autoplay={true}
          modules={[Autoplay, Navigation, Pagination]}
          navigation={{
            prevEl: '.basic-three-prev',
            nextEl: '.basic-three-next'
          }}
          pagination={{
            el: '.basic-three-pagination',
            clickable: true
          }}
          dir="ltr"
          className="swiper basic-three relative rounded-xl"
        >
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-1.png" alt="carousel-1" className="w-full rounded-xl" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-2.png" alt="carousel-1" className="w-full rounded-xl" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-3.png" alt="carousel-1" className="w-full rounded-xl" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-4.png" alt="carousel-1" className="w-full rounded-xl" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-3.png" alt="carousel-1" className="w-full rounded-xl" />
          </SwiperSlide>
          <button className="basic-three-prev z-[3] bg-neutral-900 bg-opacity-50 border border-neutral-100 hover:border-primary-300 rounded-full size-10 flex items-center justify-center text-neutral-0 hover:bg-primary-300 hover:text-neutral-0 duration-300 left-3 md:left-6 absolute top-1/2 -translate-y-1/2">
            <i className="las la-angle-left text-lg text-neutral-0"></i>
          </button>
          <button className="basic-three-next z-[3] bg-neutral-900 bg-opacity-50 border border-neutral-100 hover:border-primary-300 rounded-full size-10 flex items-center justify-center text-neutral-0 hover:bg-primary-300 hover:text-neutral-0 duration-300 right-3 md:right-6 absolute top-1/2 -translate-y-1/2">
            <i className="las la-angle-right text-lg text-neutral-0"></i>
          </button>
        </Swiper>
        <div className="basic-three-pagination"></div>
      </div>
    </div>
  )
}

export default BasicThree
