import AreaInstalled from '@/components/dashboards/app/AreaInstalled'
import CurrentDownload from '@/components/dashboards/app/CurrentDownload'
import NewInvoice from '@/components/dashboards/app/NewInvoice'
import Stats from '@/components/dashboards/app/Stats'
import TopApps from '@/components/dashboards/app/TopApps'
import TopAuthors from '@/components/dashboards/app/TopAuthors'
import TopInstalled from '@/components/dashboards/app/TopInstalled'
const AppPage = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <Stats />
      <AreaInstalled />
      <CurrentDownload />
      <NewInvoice />
      <TopApps />
      <TopInstalled />
      <TopAuthors />
    </div>
  )
}

export default AppPage
