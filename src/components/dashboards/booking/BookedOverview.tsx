import ProgressBar from '@/components/shared/ProgressBar'

const bookingData = [
  { title: 'Total Booking', value: '654.25k', percentage: '43.5%', bgColor: 'bg-success-300', width: 'w-[43.5%]' },
  { title: 'Total Sold', value: '99.45k', percentage: '65.5%', bgColor: 'bg-secondary-300', width: 'w-[65.5%]' },
  { title: 'Total Pending', value: '55.65k', percentage: '75.5%', bgColor: 'bg-warning-300', width: 'w-[75.5%]' },
  { title: 'Total Cancelled', value: '55.65k', percentage: '80.5%', bgColor: 'bg-error-300', width: 'w-[80.5%]' },
  { title: 'Total Refund', value: '32.65k', percentage: '30.5%', bgColor: 'bg-neutral-300', width: 'w-[30.5%]' }
]
const BookedOverview = () => {
  return (
    <div className="col-span-12 lg:col-span-4 4xl:col-span-6 white-box">
      <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Booked Overview</h4>
      <div className="flex flex-col gap-4 lg:gap-6">
        {bookingData.map((booking, index) => (
          <ProgressBar key={index} {...booking} />
        ))}
      </div>
    </div>
  )
}

export default BookedOverview
