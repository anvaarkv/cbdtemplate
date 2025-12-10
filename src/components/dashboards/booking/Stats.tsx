import { Swiper, SwiperSlide } from 'swiper/react'
import BookingStatChart from './BookingStatChart'

const Stats = () => {
  const swiperSlides = [
    {
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24'
    },
    {
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24'
    },
    {
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24'
    },
    {
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24'
    },
    {
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24'
    }
  ]

  return (
    <div className="col-span-12 !p-2 white-box xxl:!p-6 flex justify-center max-xxxl:flex-wrap gap-4 4xl:gap-6">
      <div dir="ltr" className="bg-neutral-20 shrink dark:bg-neutral-903 w-full max-w-[450px] rounded-xl relative">
        <Swiper className="swiper cardSlider">
          {swiperSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="px-3 py-4 md:p-4 xl:p-6 xxl:p-8 relative z-[1] min-h-[280px]">
                <img src="/images/visa-bg.png" className="absolute top-0 right-20 !opacity-10 dark:!opacity-50" alt="" />
                <div className="flex justify-between items-start mb-5 xl:mb-8">
                  <div>
                    <p className="m-text dark:text-neutral-10 font-medium mb-4">Current Balance</p>
                    <h3 className="mb-4">{slide.balance}</h3>
                  </div>
                  <button className="size-10 xl:size-[52px] rounded-full bg-[#9C6800] text-neutral-0 f-center">
                    <i className="las la-plus text-2xl xl:text-3xl"></i>
                  </button>
                </div>
                <div className="flex gap-2 mb-5 xl:mb-8">
                  <img src="/images/visa-m.png" alt="" />
                  <p>{slide.cardNumber}</p>
                </div>
                <div className="flex gap-5">
                  <div>
                    <p className="s-text mb-3">Card Holder</p>
                    <p className="xl-text font-medium">{slide.cardHolder}</p>
                  </div>
                  <div>
                    <p className="s-text mb-3">Valid Dates</p>
                    <p className="xl-text font-medium">{slide.validDate}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="card-pagination"></div>
      </div>
      <div className="rounded-xl shrink w-full max-4xl:max-w-[230px] max-sm:max-w-full max-md:max-w-1/2 bg-info-300/30 p-3 md:p-4 xl:p-6 pb-0 md:pb-0 lg:pb-0 xl:pb-0 border border-neutral-30 dark:border-neutral-500">
        <span className="size-12 f-center xxl:size-[72px] rounded-full bg-primary-300 text-neutral-0 mb-6">
          <i className="las la-plane-departure text-3xl xxl:text-5xl"></i>
        </span>
        <h3 className="mb-4">714.52k</h3>
        <p className="mb-4">Total Booking</p>
        <BookingStatChart color="#2C7BE5" />
      </div>
      <div className="rounded-xl shrink w-full max-4xl:max-w-[230px] max-sm:max-w-full max-md:max-w-1/2 bg-secondary-300/30 p-3 md:p-4 xl:p-6 pb-0 md:pb-0 lg:pb-0 xl:pb-0 border border-neutral-30 dark:border-neutral-500">
        <span className="size-12 f-center xxl:size-[72px] rounded-full bg-secondary-300 text-neutral-0 mb-6">
          <i className="las la-ticket-alt text-3xl xxl:text-5xl"></i>
        </span>
        <h3 className="mb-4">311k</h3>
        <p className="mb-4">Sold</p>
        <BookingStatChart color="#8E33FF" />
      </div>
      <div className="rounded-xl shrink w-full max-4xl:max-w-[230px] max-sm:max-w-full max-md:max-w-1/2 bg-warning-300/30 p-3 md:p-4 xl:p-6 pb-0 md:pb-0 lg:pb-0 xl:pb-0 border border-neutral-30 dark:border-neutral-500">
        <span className="size-12 f-center xxl:size-[72px] rounded-full bg-warning-300 text-neutral-0 mb-6">
          <i className="las la-plane-departure text-3xl xxl:text-5xl"></i>
        </span>
        <h3 className="mb-4">214.32k</h3>
        <p className="mb-4">Total Pending</p>
        <BookingStatChart color="#FFAB00" />
      </div>
      <div className="rounded-xl shrink w-full max-4xl:max-w-[230px] max-sm:max-w-full max-md:max-w-1/2 bg-error-300/30 p-3 md:p-4 xl:p-6 pb-0 md:pb-0 lg:pb-0 xl:pb-0 border border-neutral-30 dark:border-neutral-500">
        <span className="size-12 f-center xxl:size-[72px] rounded-full bg-error-300 text-neutral-0 mb-6">
          <i className="las la-bug text-3xl xxl:text-5xl"></i>
        </span>
        <h3 className="mb-4">124k</h3>
        <p className="mb-4">Cancelled</p>
        <BookingStatChart color="#FF5630" />
      </div>
    </div>
  )
}

export default Stats
