import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Dropdown from '@/components/shared/Dropdown'
import PaginationCenter from '@/components/shared/PaginationCenter'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
type Tour = {
  id: number
  title: string
  price: string
  postedDate: string
  booked: number
  rating: number
  reviews: string
  duration: string
  location: string
  images: string[]
}
const tours: Tour[] = [
  {
    id: 1,
    title: 'The Grand Canyon National Park',
    price: '$85.45',
    postedDate: '12 Mar 2024 9:02 AM',
    booked: 24,
    rating: 4.9,
    reviews: '2.3k Reviews',
    duration: '11 - 12 Mar 24',
    location: 'USA',
    images: ['/images/tour/tour-1.png', '/images/tour/tour-5.png', '/images/tour/tour-3.png', '/images/tour/tour-8.png']
  },
  {
    id: 2,
    title: 'Mount Fuji Adventure',
    price: '$97.20',
    postedDate: '15 Apr 2024 3:12 PM',
    booked: 18,
    rating: 4.8,
    reviews: '1.9k Reviews',
    duration: '15 - 16 Apr 24',
    location: 'Japan',
    images: ['/images/tour/tour-2.png', '/images/tour/tour-4.png', '/images/tour/tour-9.png', '/images/tour/tour-7.png']
  },
  {
    id: 3,
    title: 'Safari in Serengeti',
    price: '$110.50',
    postedDate: '21 Feb 2024 8:45 AM',
    booked: 30,
    rating: 4.7,
    reviews: '3.1k Reviews',
    duration: '21 - 22 Feb 24',
    location: 'Tanzania',
    images: ['/images/tour/tour-3.png', '/images/tour/tour-6.png', '/images/tour/tour-1.png', '/images/tour/tour-9.png']
  },
  {
    id: 4,
    title: 'Northern Lights in Norway',
    price: '$120.00',
    postedDate: '08 Jan 2024 7:30 PM',
    booked: 15,
    rating: 4.9,
    reviews: '1.5k Reviews',
    duration: '08 - 09 Jan 24',
    location: 'Norway',
    images: ['/images/tour/tour-4.png', '/images/tour/tour-5.png', '/images/tour/tour-7.png', '/images/tour/tour-2.png']
  },
  {
    id: 5,
    title: 'Great Wall of China Tour',
    price: '$90.25',
    postedDate: '05 May 2024 12:00 PM',
    booked: 28,
    rating: 4.6,
    reviews: '2.0k Reviews',
    duration: '05 - 06 May 24',
    location: 'China',
    images: ['/images/tour/tour-6.png', '/images/tour/tour-9.png', '/images/tour/tour-2.png', '/images/tour/tour-1.png']
  },
  {
    id: 6,
    title: 'Santorini Island Escape',
    price: '$75.99',
    postedDate: '22 Jun 2024 5:20 PM',
    booked: 32,
    rating: 4.9,
    reviews: '3.4k Reviews',
    duration: '22 - 23 Jun 24',
    location: 'Greece',
    images: ['/images/tour/tour-7.png', '/images/tour/tour-8.png', '/images/tour/tour-3.png', '/images/tour/tour-5.png']
  },
  {
    id: 7,
    title: 'Machu Picchu Exploration',
    price: '$105.75',
    postedDate: '10 Jul 2024 11:45 AM',
    booked: 21,
    rating: 4.8,
    reviews: '2.6k Reviews',
    duration: '10 - 11 Jul 24',
    location: 'Peru',
    images: ['/images/tour/tour-8.png', '/images/tour/tour-2.png', '/images/tour/tour-6.png', '/images/tour/tour-9.png']
  },
  {
    id: 8,
    title: 'Australian Outback Adventure',
    price: '$115.00',
    postedDate: '30 Aug 2024 10:30 AM',
    booked: 16,
    rating: 4.7,
    reviews: '2.1k Reviews',
    duration: '30 - 31 Aug 24',
    location: 'Australia',
    images: ['/images/tour/tour-9.png', '/images/tour/tour-1.png', '/images/tour/tour-5.png', '/images/tour/tour-4.png']
  },
  {
    id: 9,
    title: 'Swiss Alps Winter Retreat',
    price: '$130.85',
    postedDate: '19 Dec 2024 4:50 PM',
    booked: 40,
    rating: 5.0,
    reviews: '3.8k Reviews',
    duration: '19 - 20 Dec 24',
    location: 'Switzerland',
    images: ['/images/tour/tour-5.png', '/images/tour/tour-7.png', '/images/tour/tour-6.png', '/images/tour/tour-3.png']
  }
]

const TourList = () => {
  const [filter, setFilter] = useState(false)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Tour List" items={['Tour', 'List']} />

      {/* tour list */}
      <div className="white-box">
        <div className="bb-dashed-n30 flex justify-between items-center">
          <h4>Tour List</h4>
          <Link to="/create-tour" className="btn-primary-outlined">
            <i className="las la-plus-circle"></i> New Tour
          </Link>
        </div>

        <div className="bb-dashed-n30 flex-wrap gap-4 flex justify-between items-center">
          <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
            <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
            <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
              <i className="las la-search text-2xl"></i>
            </button>
          </form>
          <div className="flex items-center gap-4">
            <button onClick={() => setFilter(!filter)} className="flex items-center gap-2 font-semibold">
              <i className="las la-filter text-xl"></i>
              Filter
            </button>
            <CustomSelect
              options={[
                { label: 'All', value: 'all' },
                { label: 'New', value: 'new' },
                { label: 'Old', value: 'old' }
              ]}
            />
          </div>
        </div>
        <div className="bb-dashed-n30 grid grid-cols-12 gap-4 xxl:gap-6">
          {tours.map((tour) => (
            <TourCard key={tour.id} {...tour} />
          ))}
        </div>

        {/* <!-- pagination --> */}
        <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />
        {/* <!-- Tour filter --> */}
        {filter && <div onClick={() => setFilter(false)} className="inset-0 fixed bg-black bg-opacity-60 duration-300 z-[29]"></div>}
        <div className={`w-[312px] duration-300 fixed h-full top-0 ltr:right-0 rtl:left-0 z-30 p-4 md:p-6 lg:p-8 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar ${filter ? 'translate-x-0 opacity-100 visible' : 'ltr:translate-x-full rtl:-translate-x-full opacity-0 invisible'}`}>
          <div className="flex justify-between items-center pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-dashed border-neutral-40 dark:border-neutral-500">
            <h4 className="text-2xl font-semibold">Filters</h4>
            <div className="flex gap-4 items-center shrink-0 text-2xl">
              <button>
                <i className="las la-redo-alt"></i>
              </button>
              <button onClick={() => setFilter(false)}>
                <i className="las la-times"></i>
              </button>
            </div>
          </div>
          <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex mb-7 lg:mb-10">
            <input type="text" className="px-4 py-2 w-full text-sm bg-transparent" placeholder="Search..." />
            <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
              <i className="las la-search text-2xl"></i>
            </button>
          </form>

          {/* <!-- durations --> */}
          <div className="bb-dashed-n30">
            <p className="l-text font-medium mb-6">Durations</p>
            <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6 mb-6">
              <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                Start Date
              </label>
              <input type="date" className="w-full bg-transparent py-2.5 lg:py-3.5" />
            </div>
            <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6">
              <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                End Date
              </label>
              <input type="date" className="w-full bg-transparent py-2.5 lg:py-3.5" />
            </div>
          </div>

          {/* <!-- destination --> */}
          <div className="bb-dashed-n30">
            <p className="l-text font-medium mb-6">Destination</p>
            <CustomSelect
              options={[
                { label: 'USA', value: 'usa' },
                { label: 'Japan', value: 'japan' },
                { label: 'Tanzania', value: 'tanzania' },
                { label: 'Norway', value: 'norway' },
                { label: 'China', value: 'china' },
                { label: 'Greece', value: 'greece' },
                { label: 'Peru', value: 'peru' },
                { label: 'Australia', value: 'australia' },
                { label: 'Switzerland', value: 'switzerland' }
              ]}
            />
          </div>

          {/* Tour Guide */}
          <div className="bb-dashed-n30">
            <p className="l-text font-medium mb-6">Tour Guide</p>
            <CustomSelect
              options={[
                { label: 'Ben Awad', value: 'ben-awad' },
                { label: 'John Doe', value: 'john-doe' },
                { label: 'Jane Doe', value: 'jane-doe' },
                { label: 'John Smith', value: 'john-smith' },
                { label: 'Jane Smith', value: 'jane-smith' },
                { label: 'Linus Torvald', value: 'linus-torvald' },
                { label: 'Elon Musk', value: 'elon-musk' },
                { label: 'Jeff Bezos', value: 'jeff-bezos' },
                { label: 'Bill Gates', value: 'bill-gates' },
                { label: 'Mark Zuckerberg', value: 'mark-zuckerberg' },
                { label: 'Larry Page', value: 'larry-page' },
                { label: 'Sergey Brin', value: 'sergey-brin' },
                { label: 'Larry Ellison', value: 'larry-ellison' },
                { label: 'Steve Jobs', value: 'steve-jobs' },
                { label: 'Steve Wozniak', value: 'steve-wozniak' }
              ]}
            />
          </div>

          {/* <!-- Employment types --> */}
          <div className="bb-dashed-n30">
            <p className="l-text font-medium mb-6">Services</p>
            <ul className="flex flex-col gap-3">
              <li>
                <label htmlFor="audio" className="option">
                  <input type="checkbox" id="audio" aria-checked="true" defaultChecked />
                  <span className="checkbox primary"></span>
                  Audio Guide
                </label>
              </li>
              <li>
                <label htmlFor="food" className="option">
                  <input type="checkbox" id="food" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Food and Drinks
                </label>
              </li>
              <li>
                <label htmlFor="lunch" className="option">
                  <input type="checkbox" id="lunch" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Lunch
                </label>
              </li>
              <li>
                <label htmlFor="private_tour" className="option">
                  <input type="checkbox" id="private_tour" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Private tour
                </label>
              </li>
              <li>
                <label htmlFor="negotiable" className="option">
                  <input type="checkbox" id="negotiable" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Special activities
                </label>
              </li>
              <li>
                <label htmlFor="entrance_fees" className="option">
                  <input type="checkbox" id="entrance_fees" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Entrance fees
                </label>
              </li>
              <li>
                <label htmlFor="gratuities" className="option">
                  <input type="checkbox" id="gratuities" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Gratuities
                </label>
              </li>
              <li>
                <label htmlFor="pickup" className="option">
                  <input type="checkbox" id="pickup" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Pickup and drop-off
                </label>
              </li>
              <li>
                <label htmlFor="professional_guide" className="option">
                  <input type="checkbox" id="professional_guide" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Professional guide
                </label>
              </li>
              <li>
                <label htmlFor="transport" className="option">
                  <input type="checkbox" id="transport" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Transport by air-condition
                </label>
              </li>
            </ul>
          </div>

          {/* <!-- reset button --> */}
          <button className="w-full btn-primary">
            <i className="las la-redo-alt"></i> Reset Filters
          </button>
        </div>
      </div>
    </div>
  )
}

export default TourList

const TourCard = ({ title, price, postedDate, booked, rating, reviews, duration, location, images }: Tour) => {
  const [index, setIndex] = useState(1)
  return (
    <div className="n20-box !p-2 4xl:!p-3 col-span-12 md:col-span-6 xxl:col-span-4">
      <div className="rounded-xl relative mb-6 xxl:mb-8">
        <Swiper
          slidesPerView={1}
          loop={true}
          navigation={{
            nextEl: '.tour-next',
            prevEl: '.tour-prev'
          }}
          modules={[Navigation]}
          onInit={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          onSlideChange={(swiper) => {
            setIndex(swiper.realIndex)
          }}
          className="swiper tourSwiper rounded-xl"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} className="swiper-slide">
              <img src={image} className="rounded-xl" alt={title} />
            </SwiperSlide>
          ))}
          <div className="absolute right-3 bottom-3 lg:h-12 lg:w-28 w-20 h-9 p-3 items-center justify-center rounded-lg border bg-neutral-900 bg-opacity-50 border-neutral-100 flex gap-2 z-[3]">
            <button className="tour-prev">
              <i className="las la-angle-left text-lg text-neutral-0"></i>
            </button>
            <div className="tour-pagination text-neutral-0">
              {index + 1}/{images.length}
            </div>
            <button className="tour-next">
              <i className="las la-angle-right text-lg text-neutral-0"></i>
            </button>
          </div>
        </Swiper>
        <span className="py-1.5 px-3 text-sm rounded-lg text-neutral-0 bg-primary-300 absolute top-3 left-3 z-[4]">{price}</span>
      </div>
      <div className="sm:px-3 4xl:px-5 pb-3">
        <div className="flex justify-between items-start bb-dashed-n40">
          <div>
            <p className="s-text mb-2">{postedDate}</p>
            <Link to="/tour-details" className="h4 max-one-line">
              {title}
            </Link>
          </div>
          <button className="rounded-full size-9 f-center hover:bg-neutral-30 dark:hover:bg-neutral-600 duration-300">
            <Dropdown>
              <li>
                <Link to="/tour-details" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                  <i className="las la-eye text-xl"></i> View
                </Link>
              </li>
              <li>
                <Link to="/edit-job" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                  <i className="las la-download text-xl"></i> Edit
                </Link>
              </li>
              <li>
                <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                  <i className="las la-trash text-xl"></i> Delete
                </span>
              </li>
            </Dropdown>
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="col-span-1 flex items-center gap-3">
            <span className="size-9 rounded-full shrink-0 border border-neutral-40 dark:border-neutral-500 f-center bg-success-300/10 text-success-300 text-xl">
              <i className="las la-user-cog text-xl"></i>
            </span>
            <p className="l-text font-medium">{booked} Booked</p>
          </div>
          <div className="col-span-1 flex items-center gap-3">
            <span className="size-9 rounded-full shrink-0 border border-neutral-40 dark:border-neutral-500 f-center bg-warning-300/10 text-warning-300 text-xl">
              <i className="las la-star text-xl"></i>
            </span>
            <p className="l-text font-medium">
              {rating} <span className="text-neutral-100 font-normal">({reviews})</span>
            </p>
          </div>
          <div className="col-span-1 flex items-center gap-3">
            <span className="size-9 rounded-full shrink-0 border border-neutral-40 dark:border-neutral-500 f-center bg-secondary-300/10 text-secondary-300 text-xl">
              <i className="las la-clock text-xl"></i>
            </span>
            <p className="l-text font-medium">{duration}</p>
          </div>
          <div className="col-span-1 flex items-center gap-3">
            <span className="size-9 rounded-full shrink-0 border border-neutral-40 dark:border-neutral-500 f-center bg-error-300/10 text-error-300 text-xl">
              <i className="las la-map-marker-alt text-xl"></i>
            </span>
            <p className="l-text font-medium">{location}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
