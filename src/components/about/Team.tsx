import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const Team = () => {
  return (
    <section className="relative overflow-hidden bg-neutral-20 py-16 dark:bg-neutral-903 dark:text-neutral-10 xl:py-[115px] after:absolute after:w-full after:h-[55%] after:top-0 after:left-0 after:bg-neutral-0 after:dark:bg-neutral-904">
      <div className="size-32 md:size-44 xl:size-[574px] rounded-full opacity-[0.2] blur-[80px] md:blur-[100px] xl:blur-[300px] bg-error-300 absolute bottom-0 left-0"></div>
      <div className="size-32 md:size-44 xl:size-[574px] rounded-full opacity-[0.15] blur-[80px] md:blur-[100px] xl:blur-[300px] bg-error-300 absolute top-0 right-0"></div>
      <img src="/images/team-el-1.png" className="absolute max-lg:hidden top-28 left-20 z-[1]" alt="" />
      <img src="/images/why-choose-el-1.png" className="absolute max-lg:hidden top-36 right-16 z-[1] xxl:right-20" alt="" />
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-10 lg:mb-[60px] relative z-[3]">
          <h5 className="text-secondary-300 mb-4">Our Expert Team</h5>
          <h2 className="mb-3 lg:mb-6 leading-tight">Professional Team Member</h2>
          <p>These numbers are more than just statistics – they represent our commitment to excellence, innovation</p>
        </div>
        <div dir="ltr" className="relative z-[4]">
          <div className="size-52 rounded-full border border-primary-100 -top-12 -left-20 max-xl:hidden absolute"></div>
          <img src="/images/why-choose-el-3.png" className="absolute bottom-[10%] -right-10 z-[2]" alt="" />
          <Swiper
            loop={true}
            autoplay={{
              delay: 3000
            }}
            modules={[Autoplay, Navigation]}
            navigation={{
              prevEl: '.team-prev',
              nextEl: '.team-next'
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 12
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 20
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 24
              }
            }}
            className="swiper team-slider relative z-[3] rounded-xl"
          >
            <SwiperSlide className="bg-warning-300 rounded-xl text-center relative overflow-hidden group">
              <div className="w-12 h-12 overflow-hidden duration-300 group-hover:h-auto rounded-full z-[2] p-1 bg-neutral-0 dark:bg-neutral-904 absolute top-6 right-6 flex flex-col gap-1">
                <button className="bg-primary-300 group-hover:bg-neutral-903 text-neutral-0 size-10 shrink-0 rounded-full relative z-[2]">
                  <i className="las la-plus group-hover:hidden group-hover:rotate-180 text-2xl duration-300"></i>
                  <i className="las la-minus text-2xl hidden group-hover:block duration-300"></i>
                </button>
                <div className="flex flex-col gap-1 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-300 invisible group-hover:visible">
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-linkedin text-2xl"></i>
                  </a>
                </div>
              </div>
              <div className="absolute size-80 bg-success-300 opacity-0 group-hover:opacity-100 blur-[100px] z-[1] -right-2/3 -top-2/3 duration-300"></div>
              <img src="/images/team/team-1.png" alt="" />
              <div className="px-6 bg-neutral-0 dark:bg-neutral-904 pt-6 absolute bottom-0 left-0 w-full z-[3] rounded-b-xl pb-6">
                <h3 className="mb-3">John Doe</h3>
                <p className="m-text">Nursing Assistant</p>
              </div>
              <div className="w-[120%] h-[116px] bg-neutral-0 dark:bg-neutral-904 origin-bottom-left absolute bottom-0 duration-300 group-hover:rotate-0 -rotate-6 left-0 z-[2]"></div>
            </SwiperSlide>
            <SwiperSlide className="bg-warning-300 rounded-xl text-center relative overflow-hidden group">
              <div className="w-12 h-12 overflow-hidden duration-300 group-hover:h-auto rounded-full z-[2] p-1 bg-neutral-0 dark:bg-neutral-904 absolute top-6 right-6 flex flex-col gap-1">
                <button className="bg-primary-300 group-hover:bg-neutral-903 text-neutral-0 size-10 shrink-0 rounded-full relative z-[2]">
                  <i className="las la-plus group-hover:hidden group-hover:rotate-180 text-2xl duration-300"></i>
                  <i className="las la-minus text-2xl hidden group-hover:block duration-300"></i>
                </button>
                <div className="flex flex-col gap-1 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-300 invisible group-hover:visible">
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-linkedin text-2xl"></i>
                  </a>
                </div>
              </div>
              <div className="absolute size-80 bg-success-300 opacity-0 group-hover:opacity-100 blur-[100px] z-[1] -right-2/3 -top-2/3 duration-300"></div>
              <img src="/images/team/team-2.png" alt="" />
              <div className="px-6 bg-neutral-0 dark:bg-neutral-904 pt-6 absolute bottom-0 left-0 w-full z-[3] rounded-b-xl pb-6">
                <h3 className="mb-3">Bessie Cooper</h3>
                <p className="m-text">Nursing Assistant</p>
              </div>
              <div className="w-[120%] h-[116px] bg-neutral-0 dark:bg-neutral-904 origin-bottom-left absolute bottom-0 duration-300 group-hover:rotate-0 -rotate-6 left-0 z-[2]"></div>
            </SwiperSlide>
            <SwiperSlide className="bg-warning-300 rounded-xl text-center relative overflow-hidden group">
              <div className="w-12 h-12 overflow-hidden duration-300 group-hover:h-auto rounded-full z-[2] p-1 bg-neutral-0 dark:bg-neutral-904 absolute top-6 right-6 flex flex-col gap-1">
                <button className="bg-primary-300 group-hover:bg-neutral-903 text-neutral-0 size-10 shrink-0 rounded-full relative z-[2]">
                  <i className="las la-plus group-hover:hidden group-hover:rotate-180 text-2xl duration-300"></i>
                  <i className="las la-minus text-2xl hidden group-hover:block duration-300"></i>
                </button>
                <div className="flex flex-col gap-1 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-300 invisible group-hover:visible">
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-linkedin text-2xl"></i>
                  </a>
                </div>
              </div>
              <div className="absolute size-80 bg-success-300 opacity-0 group-hover:opacity-100 blur-[100px] z-[1] -right-2/3 -top-2/3 duration-300"></div>
              <img src="/images/team/team-3.png" alt="" />
              <div className="px-6 bg-neutral-0 dark:bg-neutral-904 pt-6 absolute bottom-0 left-0 w-full z-[3] rounded-b-xl pb-6">
                <h3 className="mb-3">Kathryn Murphy</h3>
                <p className="m-text">Nursing Assistant</p>
              </div>
              <div className="w-[120%] h-[116px] bg-neutral-0 dark:bg-neutral-904 origin-bottom-left absolute bottom-0 duration-300 group-hover:rotate-0 -rotate-6 left-0 z-[2]"></div>
            </SwiperSlide>
            <SwiperSlide className="bg-warning-300 rounded-xl text-center relative overflow-hidden group">
              <div className="w-12 h-12 overflow-hidden duration-300 group-hover:h-auto rounded-full z-[2] p-1 bg-neutral-0 dark:bg-neutral-904 absolute top-6 right-6 flex flex-col gap-1">
                <button className="bg-primary-300 group-hover:bg-neutral-903 text-neutral-0 size-10 shrink-0 rounded-full relative z-[2]">
                  <i className="las la-plus group-hover:hidden group-hover:rotate-180 text-2xl duration-300"></i>
                  <i className="las la-minus text-2xl hidden group-hover:block duration-300"></i>
                </button>
                <div className="flex flex-col gap-1 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-300 invisible group-hover:visible">
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-linkedin text-2xl"></i>
                  </a>
                </div>
              </div>
              <div className="absolute size-80 bg-success-300 opacity-0 group-hover:opacity-100 blur-[100px] z-[1] -right-2/3 -top-2/3 duration-300"></div>
              <img src="/images/team/team-4.png" alt="" />
              <div className="px-6 bg-neutral-0 dark:bg-neutral-904 pt-6 absolute bottom-0 left-0 w-full z-[3] rounded-b-xl pb-6">
                <h3 className="mb-3">Dianne Russel</h3>
                <p className="m-text">Nursing Assistant</p>
              </div>
              <div className="w-[120%] h-[116px] bg-neutral-0 dark:bg-neutral-904 origin-bottom-left absolute bottom-0 duration-300 group-hover:rotate-0 -rotate-6 left-0 z-[2]"></div>
            </SwiperSlide>
            <SwiperSlide className="bg-warning-300 rounded-xl text-center relative overflow-hidden group">
              <div className="w-12 h-12 overflow-hidden duration-300 group-hover:h-auto rounded-full z-[2] p-1 bg-neutral-0 dark:bg-neutral-904 absolute top-6 right-6 flex flex-col gap-1">
                <button className="bg-primary-300 group-hover:bg-neutral-903 text-neutral-0 size-10 shrink-0 rounded-full relative z-[2]">
                  <i className="las la-plus group-hover:hidden group-hover:rotate-180 text-2xl duration-300"></i>
                  <i className="las la-minus text-2xl hidden group-hover:block duration-300"></i>
                </button>
                <div className="flex flex-col gap-1 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-300 invisible group-hover:visible">
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-linkedin text-2xl"></i>
                  </a>
                </div>
              </div>
              <div className="absolute size-80 bg-success-300 opacity-0 group-hover:opacity-100 blur-[100px] z-[1] -right-2/3 -top-2/3 duration-300"></div>
              <img src="/images/team/team-1.png" alt="" />
              <div className="px-6 bg-neutral-0 dark:bg-neutral-904 pt-6 absolute bottom-0 left-0 w-full z-[3] rounded-b-xl pb-6">
                <h3 className="mb-3">John Doe</h3>
                <p className="m-text">Nursing Assistant</p>
              </div>
              <div className="w-[120%] h-[116px] bg-neutral-0 dark:bg-neutral-904 origin-bottom-left absolute bottom-0 duration-300 group-hover:rotate-0 -rotate-6 left-0 z-[2]"></div>
            </SwiperSlide>
            <SwiperSlide className="bg-warning-300 rounded-xl text-center relative overflow-hidden group">
              <div className="w-12 h-12 overflow-hidden duration-300 group-hover:h-auto rounded-full z-[2] p-1 bg-neutral-0 dark:bg-neutral-904 absolute top-6 right-6 flex flex-col gap-1">
                <button className="bg-primary-300 group-hover:bg-neutral-903 text-neutral-0 size-10 shrink-0 rounded-full relative z-[2]">
                  <i className="las la-plus group-hover:hidden group-hover:rotate-180 text-2xl duration-300"></i>
                  <i className="las la-minus text-2xl hidden group-hover:block duration-300"></i>
                </button>
                <div className="flex flex-col gap-1 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-300 invisible group-hover:visible">
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="bg-transparent hover:bg-primary-300 duration-300 border border-neutral-30 dark:border-neutral-500 hover:border-primary-300 hover:text-neutral-0 size-10 shrink-0 rounded-full inline-flex items-center justify-center">
                    <i className="lab la-linkedin text-2xl"></i>
                  </a>
                </div>
              </div>
              <div className="absolute size-80 bg-success-300 opacity-0 group-hover:opacity-100 blur-[100px] z-[1] -right-2/3 -top-2/3 duration-300"></div>
              <img src="/images/team/team-2.png" alt="" />
              <div className="px-6 bg-neutral-0 dark:bg-neutral-904 pt-6 absolute bottom-0 left-0 w-full z-[3] rounded-b-xl pb-6">
                <h3 className="mb-3">Bessie Cooper</h3>
                <p className="m-text">Nursing Assistant</p>
              </div>
              <div className="w-[120%] h-[116px] bg-neutral-0 dark:bg-neutral-904 origin-bottom-left absolute bottom-0 duration-300 group-hover:rotate-0 -rotate-6 left-0 z-[2]"></div>
            </SwiperSlide>
          </Swiper>
          <div className="mt-7 lg:mt-10 flex justify-center gap-4">
            <button className="team-prev size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 flex items-center justify-center duration-300">
              <i className="las la-angle-left text-xl"></i>
            </button>
            <button className="team-next size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 flex items-center justify-center duration-300">
              <i className="las la-angle-right text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Team
