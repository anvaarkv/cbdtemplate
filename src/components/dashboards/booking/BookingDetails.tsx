import CustomSelect from '@/components/shared/CustomSelect'
import VerticalOptions from '@/components/shared/VerticalOptions'

const bookingData = [
  {
    image: '/images/booking-1.png',
    destination: 'Fernsehturm',
    price: '$8.99',
    customer: 'Theresa Webb',
    phone: '(505) 555-0125',
    checkIn: '03 Mar 2024',
    checkInTime: '9:29 AM',
    checkOut: '03 Mar 2024',
    checkOutTime: '9:29 AM',
    status: 'Paid'
  },
  {
    image: '/images/booking-2.png',
    destination: 'Spreebogen',
    price: '$8.99',
    customer: 'Savannah Nguyen',
    phone: '(505) 555-0125',
    checkIn: '03 Mar 2024',
    checkInTime: '9:29 AM',
    checkOut: '03 Mar 2024',
    checkOutTime: '9:29 AM',
    status: 'Paid'
  },
  {
    image: '/images/booking-3.png',
    destination: 'Lessinghaus',
    price: '$8.99',
    customer: 'Devon Lane',
    phone: '(505) 555-0125',
    checkIn: '03 Mar 2024',
    checkInTime: '9:29 AM',
    checkOut: '03 Mar 2024',
    checkOutTime: '9:29 AM',
    status: 'Paid'
  },
  {
    image: '/images/booking-1.png',
    destination: 'Innenministerium',
    price: '$8.99',
    customer: 'Courtney Henry',
    phone: '(505) 555-0125',
    checkIn: '03 Mar 2024',
    checkInTime: '9:29 AM',
    checkOut: '03 Mar 2024',
    checkOutTime: '9:29 AM',
    status: 'Paid'
  },
  {
    image: '/images/booking-2.png',
    destination: 'Innenministerium',
    price: '$8.99',
    customer: 'Courtney Henry',
    phone: '(505) 555-0125',
    checkIn: '03 Mar 2024',
    checkInTime: '9:29 AM',
    checkOut: '03 Mar 2024',
    checkOutTime: '9:29 AM',
    status: 'Paid'
  },
  {
    image: '/images/booking-3.png',
    destination: 'Innenministerium',
    price: '$8.99',
    customer: 'Courtney Henry',
    phone: '(505) 555-0125',
    checkIn: '03 Mar 2024',
    checkInTime: '9:29 AM',
    checkOut: '03 Mar 2024',
    checkOutTime: '9:29 AM',
    status: 'Paid'
  }
]

const BookingDetails = () => {
  return (
    <div className="col-span-12 xxl:col-span-8">
      <div className="white-box">
        <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center sm:justify-between gap-4 items-center">
          <h4>Booking Details</h4>
          <div className="flex items-center gap-3">
            <span>Sort By : </span>
            <CustomSelect
              options={[
                { label: 'Last 15 Days', value: 'day' },
                { label: 'Last 1 Month', value: 'week' },
                { label: 'Last 6 Month', value: 'year' }
              ]}
            />
          </div>
        </div>
        <div className="checkboxes-container overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="text-left">
              <tr className="bg-neutral-20 dark:bg-neutral-903">
                <th className="px-6 py-3 duration-300">Destination</th>
                <th className="px-6 py-3 duration-300">Customer</th>
                <th className="px-6 py-3 duration-300">Check In</th>
                <th className="px-6 py-3 duration-300">Check Out</th>
                <th className="px-6 py-3 duration-300">Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {bookingData.map((booking, index) => (
                <tr key={index} className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                  <td className="px-6 py-3 min-w-[250px]">
                    <div className="flex items-center gap-4">
                      <img src={booking.image} className="rounded" width="60" alt="" />
                      <div>
                        <p className="m-text font-medium mb-1">{booking.destination}</p>
                        <span className="text-xs">{booking.price}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div>
                      <p className="m-text font-medium mb-1">{booking.customer}</p>
                      <span className="text-xs">{booking.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div>
                      <p className="m-text font-medium mb-1">{booking.checkIn}</p>
                      <span className="text-xs">{booking.checkInTime}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div>
                      <p className="m-text font-medium mb-1">{booking.checkOut}</p>
                      <span className="text-xs">{booking.checkOutTime}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className="py-2 px-5 rounded-3xl text-xs text-primary-300 bg-primary-50 border border-neutral-30 dark:border-neutral-500">{booking.status}</span>
                  </td>
                  <td>
                    <VerticalOptions />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
            <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-5">
              <div className="flex items-center gap-4">
                <p>Rows per page :</p>
                <select name="rows" id="rows" className="bg-transparent dark:bg-neutral-904">
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
              <div className="f-center gap-4">
                <p>1-10 of 100</p>
                <button>
                  <i className="las la-angle-left text-xl rtl:rotate-180"></i>
                </button>{' '}
                <button>
                  <i className="las la-angle-right text-xl rtl:rotate-180"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingDetails
