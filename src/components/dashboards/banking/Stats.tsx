import Modal from '@/components/shared/Modal'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import BankStatChart from './BankStatChart'

const Stats = () => {
  const [isOpen, setIsOpen] = useState(false)

  const cardData = [
    {
      bgColor: 'bg-warning-300/30',
      afterBgColor: 'after:bg-warning-300/40',
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24',
      hasVisaBg: true
    },
    {
      bgColor: 'bg-error-300/30',
      afterBgColor: 'after:bg-error-300/40',
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24',
      hasVisaBg: false
    },
    {
      bgColor: 'bg-warning-300/30',
      afterBgColor: 'after:bg-warning-300/40',
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24',
      hasVisaBg: true
    },
    {
      bgColor: 'bg-error-300/30',
      afterBgColor: 'after:bg-error-300/40',
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24',
      hasVisaBg: false
    },
    {
      bgColor: 'bg-warning-300/30',
      afterBgColor: 'after:bg-warning-300/40',
      balance: '$80,700.00',
      cardNumber: '•••• •••• •••• 8854',
      cardHolder: 'Felecia Brown',
      validDate: '12/24',
      hasVisaBg: true
    }
  ]

  return (
    <>
      <div className="col-span-12 md:col-span-6 xxl:col-span-4 rounded-xl bg-primary-300/30 overflow-hidden">
        <div className="px-3 pt-3 md:px-4 md:pt-4 xl:px-6 xl:pt-6 xxl:px-8 xxl:pt-8 flex justify-between items-start">
          <div>
            <p className="m-text text-[#006644] dark:text-neutral-10 font-medium mb-4">Income</p>
            <h3 className="mb-4">$66,745</h3>
            <div className="flex gap-3 items-center">
              <span className="text-[#006644] dark:text-neutral-10 flex items-center gap-2">
                <i className="las la-arrow-up text-lg"></i> 55.6%
              </span>
              <span>than last month</span>
            </div>
          </div>
          <span className="size-[52px] rounded-full bg-[#00754E] text-neutral-0 f-center">
            <i className="las la-arrow-down text-3xl"></i>
          </span>
        </div>
        <BankStatChart color="#00754E" />
      </div>

      <div className="col-span-12 md:col-span-6 xxl:col-span-4 rounded-xl bg-secondary-300/30 overflow-hidden">
        <div className="px-3 pt-3 md:px-4 md:pt-4 xl:px-6 xl:pt-6 xxl:px-8 xxl:pt-8 flex justify-between items-start">
          <div>
            <p className="m-text text-[#571F9C] dark:text-neutral-10 font-medium mb-4">Expense</p>
            <h3 className="mb-4">$9,145</h3>
            <div className="flex gap-3 items-center">
              <span className="text-[#571F9C] dark:text-neutral-10 flex items-center gap-2">
                <i className="las la-arrow-up text-lg"></i> 55.6%
              </span>
              <span>than last month</span>
            </div>
          </div>
          <span className="size-[52px] rounded-full bg-[#571F9C] text-neutral-0 f-center">
            <i className="las la-arrow-up text-3xl"></i>
          </span>
        </div>
        <BankStatChart color="#571F9C" />
      </div>

      <div dir="ltr" className="col-span-12 md:col-span-6 xxl:col-span-4 rounded-xl relative">
        <Swiper
          slidesPerView={1}
          loop={true}
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 4000
          }}
          pagination={{
            el: '.card-pagination',
            clickable: true
          }}
          className="swiper cardSlider"
        >
          {cardData.map((card, index) => (
            <SwiperSlide key={index} className="swiper-slide">
              <div className={`p-3 md:p-4 xl:p-6 xxl:p-8 relative z-[1] ${card.bgColor} after:size-80 after:absolute ${card.afterBgColor} after:rounded-full after:-bottom-[45%] after:-right-[30%] overflow-hidden rounded-xl`}>
                {card.hasVisaBg && <img src="/images/visa-bg.png" className="absolute top-0 right-20 !opacity-10 dark:opacity-10" alt="" />}
                <div className="flex justify-between items-start mb-5 xl:mb-8">
                  <div>
                    <p className="m-text dark:text-neutral-10 font-medium mb-4">Current Balance</p>
                    <h3 className="mb-4">{card.balance}</h3>
                  </div>
                  <button onClick={() => setIsOpen(true)} className="size-[52px] rounded-full bg-[#9C6800] text-neutral-0 f-center">
                    <i className="las la-plus text-3xl"></i>
                  </button>
                </div>
                <div className="flex gap-2 mb-5 xl:mb-8">
                  <img src="/images/visa-m.png" alt="" />
                  <p>{card.cardNumber}</p>
                </div>
                <div className="flex gap-5">
                  <div>
                    <p className="s-text mb-3">Card Holder</p>
                    <p className="xl-text font-medium">{card.cardHolder}</p>
                  </div>
                  <div>
                    <p className="s-text mb-3">Valid Dates</p>
                    <p className="xl-text font-medium">{card.validDate}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="card-pagination"></div>
      </div>
      {createPortal(
        <Modal isOpen={isOpen} title="Add New Card" onClose={() => setIsOpen(false)}>
          <form>
            <div className="mt-6 grid grid-cols-2 gap-4 xl:mt-8 xxxl:gap-6">
              <div className="col-span-2">
                <label htmlFor="card-number" className="mb-4 block font-medium md:text-lg">
                  Card Number
                </label>
                <div className="relative rounded-3xl border border-neutral-30 bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-903">
                  <input type="number" className="w-full rounded-3xl bg-transparent px-6 py-2.5 text-sm md:py-3" placeholder="5890 - 6858 - 6332 - 9843" id="card-number" required />
                  <img src="/images/mastercard.png" className="absolute top-1/2 -translate-y-1/2 ltr:right-4 rtl:left-4" width="20" height="20" alt="mastercard" />
                </div>
              </div>
              <div className="col-span-2">
                <label htmlFor="holder" className="mb-4 block font-medium md:text-lg">
                  Card Holder
                </label>
                <input type="text" className="w-full rounded-3xl border border-neutral-30 bg-neutral-20 px-6 py-2.5 text-sm dark:border-neutral-500 dark:bg-neutral-903 md:py-3" placeholder="Enter Name" id="holder" required />
              </div>

              <div className="col-span-2 md:col-span-1">
                <label htmlFor="month" className="mb-4 block font-medium md:text-lg">
                  Month
                </label>
                <input type="number" className="w-full rounded-3xl border border-neutral-30 bg-neutral-20 px-6 py-2.5 text-sm dark:border-neutral-500 dark:bg-neutral-903 md:py-3" placeholder="12" id="month" required />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label htmlFor="year" className="mb-4 block font-medium md:text-lg">
                  Year
                </label>
                <input type="number" className="w-full rounded-3xl border border-neutral-30 bg-neutral-20 px-6 py-2.5 text-sm dark:border-neutral-500 dark:bg-neutral-903 md:py-3" placeholder="2027" id="year" required />
              </div>
              <div className="col-span-2 mt-4">
                <button className="btn-primary w-full" type="submit">
                  Add Card
                </button>
              </div>
            </div>
          </form>
        </Modal>,
        document.body
      )}
    </>
  )
}

export default Stats
