import CustomSelect from '@/components/shared/CustomSelect'
import FilePermission from '@/components/shared/FilePermission'
import Modal from '@/components/shared/Modal'
import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
const fileList = [
  {
    id: 1,
    icon: 'las la-file-image',
    bgColor: 'bg-primary-300/10',
    borderColor: 'border-primary-300',
    textColor: 'text-primary-300',
    title: 'Product-photo-red-shirt.jpg',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    extraAvatars: 2,
    isFavourite: false
  },
  {
    id: 2,
    icon: 'las la-file-video',
    bgColor: 'bg-secondary-300/10',
    borderColor: 'border-secondary-300',
    textColor: 'text-secondary-300',
    title: 'Tutorial-how-to-bake-cake.mp4',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    isFavourite: true
  },
  {
    id: 3,
    icon: 'las la-file-pdf',
    bgColor: 'bg-warning-300/10',
    borderColor: 'border-warning-300',
    textColor: 'text-warning-300',
    title: 'Report-financial-analysis-q2.pdf',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png'],
    isFavourite: false
  },
  {
    id: 4,
    icon: 'las la-file-image',
    bgColor: 'bg-primary-300/10',
    borderColor: 'border-primary-300',
    textColor: 'text-primary-300',
    title: 'Landscape-sunset-mountains.jpg',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    extraAvatars: 2,
    isFavourite: true
  },
  {
    id: 5,
    icon: 'las la-file-video',
    bgColor: 'bg-secondary-300/10',
    borderColor: 'border-secondary-300',
    textColor: 'text-secondary-300',
    title: 'Vlog-travel-trip-italy.mp4',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    isFavourite: false
  },
  {
    id: 6,
    icon: 'las la-file-audio',
    bgColor: 'bg-success-300/10',
    borderColor: 'border-success-300',
    textColor: 'text-success-300',
    title: 'Podcast-interview-tech-expert.mp3',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png'],
    isFavourite: true
  },
  {
    id: 7,
    icon: 'las la-file-excel',
    bgColor: 'bg-info-300/10',
    borderColor: 'border-info-300',
    textColor: 'text-info-300',
    title: 'Sales-data-analysis-2024.xlsx',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    isFavourite: false
  },
  {
    id: 8,
    icon: 'las la-file-word',
    bgColor: 'bg-primary-300/10',
    borderColor: 'border-primary-300',
    textColor: 'text-primary-300',
    title: 'Project-proposal-draft.docx',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png'],
    isFavourite: true
  },
  {
    id: 9,
    icon: 'las la-file-archive',
    bgColor: 'bg-warning-300/10',
    borderColor: 'border-warning-300',
    textColor: 'text-warning-300',
    title: 'Backup-files-march-2024.zip',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    extraAvatars: 1,
    isFavourite: false
  },
  {
    id: 10,
    icon: 'las la-file-powerpoint',
    bgColor: 'bg-secondary-300/10',
    borderColor: 'border-secondary-300',
    textColor: 'text-secondary-300',
    title: 'Marketing-strategy-presentation.pptx',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png'],
    isFavourite: true
  },
  {
    id: 11,
    icon: 'las la-file-code',
    bgColor: 'bg-success-300/10',
    borderColor: 'border-success-300',
    textColor: 'text-success-300',
    title: 'Website-source-code.html',
    size: '546.45 Mb',
    date: '03 Mar 2024 9:29 AM',
    avatars: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png'],
    isFavourite: false
  }
]
const RecentFiles = () => {
  const [uploadFile, setUploadFile] = useState(false)
  const [sidebar, setSidebar] = useState(false)
  const [selectedFile, setSelectedFile] = useState<any>(fileList[0])
  const [files, setFiles] = useState(fileList)
  const [tags, setTags] = useState(false)
  const [properties, setProperties] = useState(false)
  const [shareWith, setShareWith] = useState(false)
  const handleFileClick = (id: number) => {
    const file = files.find((file) => file.id === id)
    setSelectedFile(file)
    setSidebar(true)
  }

  const hanldeFavourite = (id: number) => {
    const file = files.find((file) => file.id === id)
    if (file) {
      file.isFavourite = !file.isFavourite
      setFiles([...files])
    }
  }

  return (
    <>
      <div className="white-box">
        <div className="flex justify-between items-center bb-dashed-n30">
          <div className="flex items-center gap-4">
            <h4>Recent Files</h4>
            <button onClick={() => setUploadFile(true)} className="size-7 rounded-full bg-primary-300 text-neutral-0 f-center">
              <i className="las la-plus text-lg"></i>
            </button>
            <Modal isOpen={uploadFile} title="Upload File" onClose={() => setUploadFile(false)}>
              <form action="#" className="single-file my-4 xl:my-6">
                <div className="flex flex-col items-center text-center clickable-single cursor-pointer bg-neutral-20 border border-neutral-30 dark:border-neutral-500 dark:bg-neutral-903 rounded-xl p-6 lg:p-10">
                  <img src="/images/single-file.png" className="mb-6" alt="" />
                  <h5 className="font-semibold mb-4">Drop or Select file</h5>
                  <p>
                    Drop files here or click <span className="text-primary-300">Browse</span> through your machine
                  </p>
                </div>
              </form>
              <div className="flex gap-4 xxl:gap-6">
                <button className="btn-primary w-full">Upload</button>
                <button className="btn-primary-outlined w-full">Create</button>
              </div>
            </Modal>
          </div>
          <a href="#" className="h6 flex items-center gap-3">
            View All <i className="las la-arrow-right text-xl"></i>
          </a>
        </div>
        <div className="flex flex-col gap-4 file-list">
          {fileList.map((file, index) => (
            <div key={index} className="p-4 xl:p-6 cursor-pointer rounded-xl hover:shadow-lg duration-300 bg-neutral-20 dark:bg-neutral-903 flex justify-between items-center gap-4 flex-wrap">
              <div onClick={() => handleFileClick(file.id)} className="flex grow gap-4 xxl:gap-6">
                <span className={`size-14 shrink-0 flex justify-center ${file.bgColor} items-center rounded-lg border ${file.borderColor} ${file.textColor}`}>
                  <i className={`${file.icon} text-3xl`}></i>
                </span>
                <div>
                  <p className="l-text font-medium mb-2">{file.title}</p>
                  <p className="s-text">
                    {file.size} • {file.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-4">
                <div className="f-center">
                  {file.avatars.map((avatar, avatarIndex) => (
                    <img key={avatarIndex} className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src={avatar} alt="" />
                  ))}
                  {file.extraAvatars && <div className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2 bg-primary-300 font-semibold text-neutral-0 text-xs f-center">{file.extraAvatars}+</div>}
                </div>
                <button className="size-8 rounded-full hover:bg-neutral-40 hover:dark:bg-neutral-500 duration-300 f-center"></button>
                <VerticalOptions />
              </div>
            </div>
          ))}
        </div>
      </div>
      {sidebar && (
        <div>
          <div onClick={() => setSidebar(false)} className="inset-0 fixed bg-black bg-opacity-60 duration-300 z-[29]"></div>
          <div className="w-[312px] sm:w-[500px] duration-300 fixed h-full top-0 right-0 bottom-0 z-30 p-4 md:p-6 xxl:p-8 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center bb-dashed-n30">
              <h4 className="text-2xl font-semibold">View Info</h4>
              <div className="flex gap-4 items-center shrink-0 text-2xl">
                <button onClick={() => hanldeFavourite(selectedFile.id)} className="size-8 rounded-full hover:bg-neutral-40 hover:dark:bg-neutral-500 duration-300 f-center"></button>
                <button onClick={() => setSidebar(false)}>
                  <i className="las la-times"></i>
                </button>
              </div>
            </div>

            <div className="bb-dashed-n30">
              <span className={`size-14 shrink-0 xxl:size-[76px] flex justify-center ${selectedFile.bgColor} items-center rounded-lg border ${selectedFile.borderColor} ${selectedFile.textColor} mb-4 xxl:mb-6`}>
                <i className={`${selectedFile.icon} text-3xl xxl:text-4xl`}></i>
              </span>
              <p className="l-text font-medium">{selectedFile.title}</p>
            </div>
            {/* <!-- tags --> */}
            <div className="bb-dashed-n30">
              <div className="flex justify-between items-center">
                <p className="l-text font-medium">Tags</p>
                <button onClick={() => setTags(!tags)} className="size-8 rounded-full f-center hover:bg-neutral-30 dark:hover:bg-neutral-500 duration-300">
                  <i className={`las la-angle-down text-lg duration-300 ${tags ? 'rotate-180' : ''}`}></i>
                </button>
              </div>
              <AnimateHeight height={tags ? 'auto' : 0}>
                <div className="mt-4">
                  <CustomSelect
                    options={[
                      { label: 'Tag 1', value: 'tag1' },
                      { label: 'Tag 2', value: 'tag2' },
                      { label: 'Tag 3', value: 'tag3' },
                      { label: 'Tag 4', value: 'tag4' },
                      { label: 'Tag 5', value: 'tag5' },
                      { label: 'Tag 6', value: 'tag6' },
                      { label: 'Tag 7', value: 'tag7' },
                      { label: 'Tag 8', value: 'tag8' }
                    ]}
                    placeholder="Add tags"
                    isMulti={true}
                  />
                </div>
              </AnimateHeight>
            </div>

            {/* <!-- Properties --> */}
            <div className="bb-dashed-n30">
              <div className="flex justify-between items-center">
                <p className="l-text font-medium">Properties</p>
                <button onClick={() => setProperties(!properties)} className="size-8 rounded-full f-center hover:bg-neutral-30 dark:hover:bg-neutral-500 duration-300">
                  <i className={`las la-angle-down text-lg duration-300 ${properties ? 'rotate-180' : ''}`}></i>
                </button>
              </div>
              <AnimateHeight height={properties ? 'auto' : 0}>
                <div className="bg-neutral-20 mt-4 xxl:mt-6 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 rounded-xl p-3 lg:p-4 xxl:p-5">
                  <table>
                    <tr>
                      <td className="m-text w-36">Size</td>
                      <td>
                        <span className="m-text font-medium">22.89 Mb</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="m-text w-36">Modified</td>
                      <td>
                        <span className="m-text font-medium">02 Mar 2024 9:29 AM</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="m-text w-36">Size</td>
                      <td>
                        <span className="m-text font-medium">Video</span>
                      </td>
                    </tr>
                  </table>
                </div>
              </AnimateHeight>
            </div>

            {/* <!-- share with --> */}
            <div className="bb-dashed-n30">
              <div className="flex justify-between items-center">
                <p className="l-text font-medium">File Share With</p>
                <button onClick={() => setShareWith(!shareWith)} className="size-7 rounded-full bg-primary-300 text-neutral-0 f-center">
                  <i className="las la-plus text-lg"></i>
                </button>
                <Modal isOpen={shareWith} title="Share With" onClose={() => setShareWith(false)}>
                  <div>
                    <form className="rounded-xl bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-2 flex mb-7 xxl:mb-10">
                      <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Enter Email..." />
                      <button className="size-10 shrink-0 rounded-lg bg-primary-300 text-neutral-0 f-center">
                        <i className="las la-arrow-right text-2xl"></i>
                      </button>
                    </form>
                    <div className="flex flex-col gap-5 xxl:gap-8 mb-7 xxl:mb-10">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 md:gap-4">
                          <img src="/images/avatar/avatar-big-1.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                          <div>
                            <p className="mb-1 l-text font-medium">Arlene McCoy</p>
                            <p className="s-text">example@gmail.com</p>
                          </div>
                        </div>
                        <FilePermission />
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 md:gap-4">
                          <img src="/images/avatar/avatar-big-5.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                          <div>
                            <p className="mb-1 l-text font-medium">Robert Fox</p>
                            <p className="s-text">example@gmail.com</p>
                          </div>
                        </div>
                        <FilePermission />
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 md:gap-4">
                          <img src="/images/avatar/avatar-big-2.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                          <div>
                            <p className="mb-1 l-text font-medium">Kathryn Murphy</p>
                            <p className="s-text">example@gmail.com</p>
                          </div>
                        </div>
                        <FilePermission />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 xxl:gap-6 justify-between items-center">
                    <button onClick={() => setShareWith(false)} className="flex gap-4">
                      <i className="las la-link text-xl"></i> <span className="h6">Copy Link</span>
                    </button>
                    <button className="btn-primary-outlined">Close</button>
                  </div>
                </Modal>
              </div>
              <div className="flex flex-col gap-4 xxl:gap-6 n30-box !p-2 xl:!p-5 mt-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 md:gap-4">
                    <img src="/images/avatar/avatar-big-1.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                    <div>
                      <p className="mb-1 l-text font-medium">Arlene McCoy</p>
                      <p className="s-text">example@gmail.com</p>
                    </div>
                  </div>
                  <FilePermission />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 md:gap-4">
                    <img src="/images/avatar/avatar-big-5.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                    <div>
                      <p className="mb-1 l-text font-medium">Robert Fox</p>
                      <p className="s-text">example@gmail.com</p>
                    </div>
                  </div>
                  <FilePermission />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 md:gap-4">
                    <img src="/images/avatar/avatar-big-2.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                    <div>
                      <p className="mb-1 l-text font-medium">Kathryn Murphy</p>
                      <p className="s-text">example@gmail.com</p>
                    </div>
                  </div>
                  <FilePermission />
                </div>
              </div>
            </div>

            {/* <!-- reset button --> */}
            <button className="w-full btn-error-outlined">
              <i className="las la-trash text-lg"></i> Delete
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default RecentFiles
