import { Autoplay, EffectCoverflow, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden bg-neutral-0 py-16 dark:bg-neutral-904 dark:text-neutral-10 xl:py-28">
      <img src="/images/testimonial-el-1.png" className="absolute max-xl:hidden top-28 left-20 xxl:left-36" alt="" />
      <img src="/images/testimonial-el-2.png" className="absolute left-10 max-xl:hidden bottom-10" alt="" />
      <img src="/images/testimonial-el-3.png" className="absolute right-10 bottom-9 growbig" alt="" />
      <img src="/images/why-choose-el-2.png" width="167" className="absolute max-xl:hidden right-5 xxl:right-20 top-5 xxl:top-16" alt="" />
      <div className="container">
        <div className="grid grid-cols-12 gap-4 lg:gap-6 relative z-[4] items-center">
          <div className="col-span-12 lg:col-span-5">
            <h5 className="text-secondary-300 mb-4">Real-World Testimonial</h5>
            <h2 className="mb-3 lg:mb-6 leading-tight">Client Success Stories on DashHub</h2>
            <p className="mb-6 lg:mb-10">Showcase testimonials from a variety of clients across different industries to demonstrate broad applicability. Use vivid quotes from clients, highlighting specific results.</p>
            <div className="flex gap-4">
              <button className="testi-prev size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 flex items-center justify-center duration-300">
                <i className="las la-angle-left text-xl"></i>
              </button>
              <button className="testi-next size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 flex items-center justify-center duration-300">
                <i className="las la-angle-right text-xl"></i>
              </button>
            </div>
          </div>
          <div dir="ltr" className="col-span-12 lg:col-span-7 xl:col-span-6 xl:col-start-7 relative">
            <Swiper
              slidesPerView={1}
              autoplay
              loop
              navigation={{
                prevEl: '.testi-prev',
                nextEl: '.testi-next'
              }}
              effect="coverflow"
              grabCursor
              centeredSlides
              modules={[Autoplay, EffectCoverflow, Navigation]}
              coverflowEffect={{
                rotate: 0,
                stretch: 80,
                depth: 200,
                modifier: 1,
                slideShadows: false
              }}
              breakpoints={{
                300: {
                  slidesPerView: 1.2
                },
                450: {
                  slidesPerView: 1.4
                },
                550: {
                  slidesPerView: 1.7
                },
                768: {
                  slidesPerView: 2
                }
              }}
              wrapperClass="py-5"
              className="swiper testimonial-swiper"
            >
              <SwiperSlide>
                <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl slide-inner shadow-custom-3 px-3 py-6 sm:px-4 md:p-6 xl:p-8 relative">
                  <img src="/images/testimonial-el-2.png" width="69" height="78" className="opacity-50 absolute top-10 right-8" alt="" />
                  <div className="relative size-[88px] rounded-full">
                    <img src="/images/users/user-m-1.png" className="rounded-full" alt="" />
                    <span className="inline-flex size-10 bg-primary-300 border-2 border-neutral-0 dark:border-neutral-904 rounded-full absolute -bottom-4 right-0 items-center justify-center">
                      <i className="las la-quote-right text-neutral-0 text-2xl"></i>
                    </span>
                  </div>
                  <p className="l-text mb-6 mt-8 lg:mt-10">DashHub has been a game-changer for our business. We can now track our key metrics in real-time</p>
                  <div className="flex items-center gap-1 text-xl text-warning-300 mb-4">
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star-half-alt"></i>
                  </div>
                  <h4 className="mb-4">Kathryn Murphy</h4>
                  <p>Teacher</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl slide-inner shadow-custom-3 px-3 py-6 sm:px-4 md:p-6 xl:p-8 relative">
                  <img src="/images/testimonial-el-2.png" width="69" height="78" className="opacity-50 absolute top-10 right-8" alt="" />
                  <div className="relative size-[88px] rounded-full">
                    <img src="/images/users/user-m-1.png" className="rounded-full" alt="" />
                    <span className="inline-flex size-10 bg-primary-300 border-2 border-neutral-0 dark:border-neutral-904 rounded-full absolute -bottom-4 right-0 items-center justify-center">
                      <i className="las la-quote-right text-neutral-0 text-2xl"></i>
                    </span>
                  </div>
                  <p className="l-text mb-6 mt-8 lg:mt-10">DashHub has been a game-changer for our business. We can now track our key metrics in real-time</p>
                  <div className="flex items-center gap-1 text-xl text-warning-300 mb-4">
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star-half-alt"></i>
                  </div>
                  <h4 className="mb-4">Kathryn Murphy</h4>
                  <p>Teacher</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl slide-inner shadow-custom-3 px-3 py-6 sm:px-4 md:p-6 xl:p-8 relative">
                  <img src="/images/testimonial-el-2.png" width="69" height="78" className="opacity-50 absolute top-10 right-8" alt="" />
                  <div className="relative size-[88px] rounded-full">
                    <img src="/images/users/user-m-1.png" className="rounded-full" alt="" />
                    <span className="inline-flex size-10 bg-primary-300 border-2 border-neutral-0 dark:border-neutral-904 rounded-full absolute -bottom-4 right-0 items-center justify-center">
                      <i className="las la-quote-right text-neutral-0 text-2xl"></i>
                    </span>
                  </div>
                  <p className="l-text mb-6 mt-8 lg:mt-10">DashHub has been a game-changer for our business. We can now track our key metrics in real-time</p>
                  <div className="flex items-center gap-1 text-xl text-warning-300 mb-4">
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star-half-alt"></i>
                  </div>
                  <h4 className="mb-4">Kathryn Murphy</h4>
                  <p>Teacher</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl slide-inner shadow-custom-3 px-3 py-6 sm:px-4 md:p-6 xl:p-8 relative">
                  <img src="/images/testimonial-el-2.png" width="69" height="78" className="opacity-50 absolute top-10 right-8" alt="" />
                  <div className="relative size-[88px] rounded-full">
                    <img src="/images/users/user-m-1.png" className="rounded-full" alt="" />
                    <span className="inline-flex size-10 bg-primary-300 border-2 border-neutral-0 dark:border-neutral-904 rounded-full absolute -bottom-4 right-0 items-center justify-center">
                      <i className="las la-quote-right text-neutral-0 text-2xl"></i>
                    </span>
                  </div>
                  <p className="l-text mb-6 mt-8 lg:mt-10">DashHub has been a game-changer for our business. We can now track our key metrics in real-time</p>
                  <div className="flex items-center gap-1 text-xl text-warning-300 mb-4">
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star"></i>
                    <i className="las la-star-half-alt"></i>
                  </div>
                  <h4 className="mb-4">Kathryn Murphy</h4>
                  <p>Teacher</p>
                </div>
              </SwiperSlide>
            </Swiper>
            <div className="testimonial-pagination"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
