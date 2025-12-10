import ConversionRate from '@/components/dashboards/analytics/ConversionRate'
import CurrentSubject from '@/components/dashboards/analytics/CurrentSubject'
import CurrentVisits from '@/components/dashboards/analytics/CurrentVisits'
import OrderTimeline from '@/components/dashboards/analytics/OrderTimeline'
import RecentNews from '@/components/dashboards/analytics/RecentNews'
import Stats from '@/components/dashboards/analytics/Stats'
import Tasks from '@/components/dashboards/analytics/Tasks'
import TrafficBySite from '@/components/dashboards/analytics/TrafficBySite'
import WebsiteVisits from '@/components/dashboards/analytics/WebsiteVisits'

const Analytics = () => {
  return (
    <>
      <h2 className="mb-7 xl:mb-10">Hi, Welcome back 👋</h2>
      <div className="grid grid-cols-12 gap-4 xxl:gap-6">
        <Stats />
        <WebsiteVisits />
        <CurrentVisits />
        <ConversionRate />
        <CurrentSubject />
        <RecentNews />
        <OrderTimeline />
        <Tasks />
        <TrafficBySite />
      </div>
    </>
  )
}

export default Analytics
