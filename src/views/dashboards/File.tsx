import DataActivity from '@/components/dashboards/file/DataActivity'
import FileOverview from '@/components/dashboards/file/FileOverview'
import Folders from '@/components/dashboards/file/Folders'
import MoreStorage from '@/components/dashboards/file/MoreStorage'
import RecentFiles from '@/components/dashboards/file/RecentFiles'
import Stats from '@/components/dashboards/file/Stats'
import UploadFile from '@/components/dashboards/file/UploadFile'

const File = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <div className="col-span-12 lg:col-span-8 space-y-4 xxl:space-y-6">
        <Stats />
        <DataActivity />
        <RecentFiles />
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-4 xxl:space-y-6">
        <UploadFile />
        <FileOverview />
        <Folders />
        <MoreStorage />
      </div>
    </div>
  )
}

export default File
