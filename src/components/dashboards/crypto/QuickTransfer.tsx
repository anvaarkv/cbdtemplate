import CustomSelect from '@/components/shared/CustomSelect'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const QuickTransfer = () => {
  return (
    <div className="col-span-12 lg:col-span-6 xxxl:col-span-4 white-box">
      <h4 className="bb-dashed-n30">Quick Transfer</h4>
      <div className="flex justify-between items-center mb-6">
        <p className="l-text font-medium">Recent</p>
        <a href="#" className="h6 text-primary-300 font-semibold">
          View All <i className="las la-arrow-right text-lg"></i>
        </a>
      </div>
      <div dir="ltr" className="mb-4 xl:mb-6 flex gap-4 xxl:gap-6 justify-between items-center">
        <button className="card-user-prev shrink-0 size-10 flex rounded-full border border-primary-300 justify-center items-center text-primary-300 hover:bg-primary-300 hover:text-neutral-0 duration-300">
          <i className="las la-angle-left text-xl"></i>
        </button>
        <Swiper
          slidesPerView={5}
          loop={true}
          centeredSlides={true}
          spaceBetween={20}
          modules={[Autoplay, Navigation]}
          autoplay={{
            delay: 4000
          }}
          navigation={{
            nextEl: '.card-user-next',
            prevEl: '.card-user-prev'
          }}
          onClick={(swiper) => {
            swiper.slideTo(swiper.clickedIndex)
          }}
          className="swiper cardUser !py-3"
        >
          <SwiperSlide className="swiper-slide">
            <img src="/images/avatar/avatar-big-1.png" width="48" height="48" className="rounded-full" alt="" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <img src="/images/avatar/avatar-big-2.png" width="48" height="48" className="rounded-full" alt="" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <img src="/images/avatar/avatar-big-3.png" width="48" height="48" className="rounded-full" alt="" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <img src="/images/avatar/avatar-big-4.png" width="48" height="48" className="rounded-full" alt="" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <img src="/images/avatar/avatar-big-5.png" width="48" height="48" className="rounded-full" alt="" />
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <img src="/images/avatar/avatar-big-4.png" width="48" height="48" className="rounded-full" alt="" />
          </SwiperSlide>
        </Swiper>
        <button className="card-user-next shrink-0 size-10 flex rounded-full border border-primary-300 justify-center items-center text-primary-300 hover:bg-primary-300 hover:text-neutral-0 duration-300">
          <i className="las la-angle-right text-xl"></i>
        </button>
      </div>
      <div className="relative mb-6">
        <CustomSelect
          options={[
            { label: 'X Bank', value: 'x-bank' },
            { label: 'Y Bank', value: 'y-bank' },
            { label: 'Z Bank', value: 'z-bank' }
          ]}
        />
      </div>
      <div className="flex items-center gap-6">
        <div className="relative w-28">
          <CustomSelect
            options={[
              { label: '$', value: 'usd' },
              { label: '€', value: 'eur' },
              { label: '£', value: 'gbp' }
            ]}
          />
        </div>
        <div className="form-input">
          <input type="number" className="!py-2.5" id="amount" placeholder="Textfield" />
          <label htmlFor="amount">Enter Amount</label>
        </div>
      </div>
      <div className="flex justify-between items-center my-5 xl:my-8">
        <p className="font-medium l-text">Your Balance</p>
        <p className="l-text">$99.24</p>
      </div>
      <button className="w-full btn-primary">Transfer Now</button>
    </div>
  )
}

export default QuickTransfer
