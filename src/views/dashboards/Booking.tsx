import BookedOverview from '@/components/dashboards/booking/BookedOverview'
import BookingDetails from '@/components/dashboards/booking/BookingDetails'
import BookingStats from '@/components/dashboards/booking/BookingStats'
import CustomerReviews from '@/components/dashboards/booking/CustomerReviews'
import NewestBooking from '@/components/dashboards/booking/NewestBooking'
import Statboxes from '@/components/dashboards/booking/Statboxes'
import Stats from '@/components/dashboards/booking/Stats'
import ToursAvailable from '@/components/dashboards/booking/ToursAvailable'

const Booking = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <Stats />
      <BookingStats />
      <ToursAvailable />
      <Statboxes />
      <BookedOverview />
      <NewestBooking />
      <BookingDetails />
      <CustomerReviews />
    </div>
  )
}

export default Booking
