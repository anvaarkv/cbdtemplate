import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const bookingData = [
  {
    image: '/images/booking-1.png',
    avatar: '/images/avatar/avatar-big-1.png',
    name: 'Devon Lane',
    date: '28 Feb 2024 5:35 AM',
    price: '$52.64'
  },
  {
    image: '/images/booking-2.png',
    avatar: '/images/avatar/avatar-big-2.png',
    name: 'Devon Lane',
    date: '28 Feb 2024 5:35 AM',
    price: '$52.64'
  },
  {
    image: '/images/booking-3.png',
    avatar: '/images/avatar/avatar-big-3.png',
    name: 'Devon Lane',
    date: '28 Feb 2024 5:35 AM',
    price: '$52.64'
  },
  {
    image: '/images/booking-2.png',
    avatar: '/images/avatar/avatar-big-2.png',
    name: 'Devon Lane',
    date: '28 Feb 2024 5:35 AM',
    price: '$52.64'
  }
]

const NewestBooking = () => {
  return (
    <div className="col-span-12 white-box">
      <div className="flex justify-between items-center bb-dashed-n30">
        <div>
          <h4 className="mb-2">Newest Booking</h4>
          <p className="m-text">12 Booking</p>
        </div>
        <div className="flex justify-center gap-4">
          <button className="booking-prev rtl:rotate-180 size-9 xxl:size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 f-center duration-300">
            <i className="las la-angle-left text-xl"></i>
          </button>
          <button className="booking-next rtl:rotate-180 size-9 xxl:size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 f-center duration-300">
            <i className="las la-angle-right text-xl"></i>
          </button>
        </div>
      </div>
      <div dir="ltr">
        <Swiper
          slidesPerView="auto"
          loop={true}
          centeredSlides={true}
          spaceBetween={20}
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{
            delay: 3500
          }}
          pagination={{
            el: '.booking-pagination',
            clickable: true
          }}
          navigation={{
            nextEl: '.booking-next',
            prevEl: '.booking-prev'
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 12
            },
            1600: {
              slidesPerView: 3,
              spaceBetween: 20
            }
          }}
          className="swiper bookingSlider"
        >
          {bookingData.map((booking, index) => (
            <SwiperSlide key={index}>
              <div className="n20-box !p-2 xxl:!p-3">
                <img src={booking.image} className="rounded-xl w-full mb-5 xxl:mb-7" alt="" />
                <div className="sm:px-2 xl:px-4 pb-3">
                  <div className="flex gap-2 xl:gap-4 items-center bb-dashed-n40">
                    <span className="flex items-center gap-2">
                      <i className="las la-clock text-lg"></i>
                      <span className="text-xs md:text-sm">3 days 2 nights</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <i className="las la-user-friends text-lg"></i>
                      <span className="text-xs md:text-sm">3-5 Guests</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 md:gap-4">
                      <img src={booking.avatar} className="rounded-full size-10 lg:size-14" alt="" />
                      <div>
                        <p className="l-text font-medium mb-2">{booking.name}</p>
                        <p className="s-text">{booking.date}</p>
                      </div>
                    </div>
                    <span className="btn-error rounded-xl">{booking.price}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="booking-pagination xxl:mt-8"></div>
    </div>
  )
}

export default NewestBooking
