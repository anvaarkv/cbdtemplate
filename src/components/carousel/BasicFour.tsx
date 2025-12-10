import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const BasicFour = () => {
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
            prevEl: '.basic-four-prev',
            nextEl: '.basic-four-next'
          }}
          pagination={{
            el: '.basic-four-pagination',
            clickable: true
          }}
          dir="ltr"
          className="swiper basic-four relative rounded-xl"
        >
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-1.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6 flex justify-between items-start">
              <div>
                <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
                <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
              </div>
              <button className="size-8 rounded-full hover:bg-neutral-30 duration-300 shrink-0 dark:hover:bg-neutral-700">
                <i className="las la-ellipsis-v text-2xl"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-2.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6 flex justify-between items-start">
              <div>
                <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
                <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
              </div>
              <button className="size-8 rounded-full hover:bg-neutral-30 duration-300 shrink-0 dark:hover:bg-neutral-700">
                <i className="las la-ellipsis-v text-2xl"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-3.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6 flex justify-between items-start">
              <div>
                <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
                <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
              </div>
              <button className="size-8 rounded-full hover:bg-neutral-30 duration-300 shrink-0 dark:hover:bg-neutral-700">
                <i className="las la-ellipsis-v text-2xl"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide rounded-xl overflow-hidden">
            <img src="/images/carousel/basic-caption-4.png" alt="carousel-1" className="w-full rounded-t-xl" />
            <div className="bg-neutral-0 dark:bg-neutral-904 rounded-b-xl p-3 md:p-4 xl:p-6 flex justify-between items-start">
              <div>
                <h4 className="mb-2 md:mb-4">Embracing the Wilderness</h4>
                <p className="max-sm:hidden m-text">In the heart of nature lies a sanctuary of tranquility and wonder.</p>
              </div>
              <button className="size-8 rounded-full hover:bg-neutral-30 duration-300 shrink-0 dark:hover:bg-neutral-700">
                <i className="las la-ellipsis-v text-2xl"></i>
              </button>
            </div>
          </SwiperSlide>
          <button className="basic-four-prev z-[3] bg-neutral-900 bg-opacity-50 border border-neutral-100 hover:border-primary-300 rounded-full size-10 flex items-center justify-center text-neutral-0 hover:bg-primary-300 hover:text-neutral-0 duration-300 left-6 absolute top-[37%] -translate-y-1/2">
            <i className="las la-angle-left text-lg text-neutral-0"></i>
          </button>
          <button className="basic-four-next z-[3] bg-neutral-900 bg-opacity-50 border border-neutral-100 hover:border-primary-300 rounded-full size-10 flex items-center justify-center text-neutral-0 hover:bg-primary-300 hover:text-neutral-0 duration-300 right-6 absolute top-[37%] -translate-y-1/2">
            <i className="las la-angle-right text-lg text-neutral-0"></i>
          </button>
        </Swiper>
      </div>
    </div>
  )
}

export default BasicFour
