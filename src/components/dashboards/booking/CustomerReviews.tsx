import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const reviewsData = [
  {
    image: '/images/why-choose-el-1.png',
    avatar: '/images/users/user-m-1.png',
    rating: 4.5,
    review: 'Softify has been a game-changer for our business. We can now track our key metrics in real-time',
    tags: ['Great Service', 'Best Price', 'Amazing'],
    name: 'Brooklyn Simmons',
    date: 'Posted 04 Mar 2024 09:25 AM'
  },
  {
    image: '/images/why-choose-el-1.png',
    avatar: '/images/users/user-m-1.png',
    rating: 4.5,
    review: 'Softify has been a game-changer for our business. We can now track our key metrics in real-time',
    tags: ['Great Service', 'Best Price', 'Amazing'],
    name: 'Brooklyn Simmons',
    date: 'Posted 04 Mar 2024 09:25 AM'
  },
  {
    image: '/images/why-choose-el-1.png',
    avatar: '/images/users/user-m-1.png',
    rating: 4.5,
    review: 'Softify has been a game-changer for our business. We can now track our key metrics in real-time',
    tags: ['Great Service', 'Best Price', 'Amazing'],
    name: 'Brooklyn Simmons',
    date: 'Posted 04 Mar 2024 09:25 AM'
  }
]

const CustomerReviews = () => {
  return (
    <div className="col-span-12 xxl:col-span-4 white-box">
      <div className="flex justify-between items-center bb-dashed-n30">
        <div>
          <h4 className="mb-2">Customer Reviews</h4>
          <p className="m-text">12+ Reviews</p>
        </div>
        <div className="flex justify-center gap-4">
          <button className="booking-review-prev rtl:rotate-180 size-9 xxl:size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 f-center duration-300">
            <i className="las la-angle-left text-xl"></i>
          </button>
          <button className="booking-review-next rtl:rotate-180 size-9 xxl:size-12 border rounded-full border-primary-300 text-primary-300 hover:bg-primary-300 hover:text-neutral-0 f-center duration-300">
            <i className="las la-angle-right text-xl"></i>
          </button>
        </div>
      </div>
      <div dir="ltr" className="swiper bookingReviewSwiper rounded-xl">
        <Swiper
          slidesPerView={1}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{
            delay: 3500
          }}
          pagination={{
            el: '.booking-review-pagination',
            clickable: true
          }}
          navigation={{
            nextEl: '.booking-review-next',
            prevEl: '.booking-review-prev'
          }}
          className="swiper-wrapper"
        >
          {reviewsData.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="n20-box relative">
                <img src={review.image} width="69" className="absolute top-6 right-6" alt="" />
                <div className="relative max-w-max mb-8">
                  <img src={review.avatar} width="88" className="rounded-full" alt="" />
                  <span className="absolute -bottom-2 -right-2 f-center size-10 rounded-full text-neutral-0 bg-primary-300 border-2 border-neutral-0 dark:border-neutral-904">
                    <i className="las la-quote-right text-2xl"></i>
                  </span>
                </div>
                <div className="flex gap-1 text-2xl text-warning-300 mb-4">
                  {[...Array(Math.floor(review.rating))].map((_, i) => (
                    <i key={i} className="las la-star"></i>
                  ))}
                  {review.rating % 1 !== 0 && <i className="las la-star-half-alt"></i>}
                </div>
                <p className="mb-4 l-text">{review.review}</p>
                <div className="flex flex-wrap gap-4 bb-dashed-n40 xl:mb-5 xl:pb-5">
                  {review.tags.map((tag, i) => (
                    <span key={i} className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 py-2 px-5">
                      {tag}
                    </span>
                  ))}
                </div>
                <h5 className="mb-3">{review.name}</h5>
                <p className="s-text">{review.date}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="booking-review-pagination"></div>
    </div>
  )
}

export default CustomerReviews
