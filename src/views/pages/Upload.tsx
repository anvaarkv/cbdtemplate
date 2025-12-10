import BreadCrumb from '@/components/shared/BreadCrumb'
import AvatarUpload from '@/components/upload/AvatarUpload'
import Multifile from '@/components/upload/Multifile'
import SingleFile from '@/components/upload/SingleFile'
import UploadBox from '@/components/upload/UploadBox'

const Upload = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Upload" items={['Pages', 'Upload']} />

      <section className="white-box">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Multifile />
          <SingleFile />
          <AvatarUpload />
          <UploadBox />
        </div>
      </section>
    </div>
  )
}

export default Upload
