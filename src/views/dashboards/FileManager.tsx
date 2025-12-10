import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import FilePermission from '@/components/shared/FilePermission'
import Modal from '@/components/shared/Modal'
import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import OutsideClickHandler from 'react-outside-click-handler'

const filesfolderList = [
  {
    id: 1,
    isFav: false,
    title: 'Docs',
    type: 'folder',
    size: '2.24gb',
    date: '17 Feb 2024',
    time: '12:30 PM',
    shared: ['/images/avatar/avatar-1.png', '/images/avatar/avatar-3.png', '/images/avatar/avatar-4.png'],
    checked: false
  },
  {
    id: 2,
    isFav: false,
    title: 'Projects',
    type: 'folder',
    size: '2.54gb',
    date: '19 Feb 2024',
    time: '12:50 PM',
    shared: ['/images/avatar/avatar-3.png', '/images/avatar/avatar-5.png', '/images/avatar/avatar-4.png'],
    checked: false
  },
  {
    id: 3,
    isFav: false,
    title: 'Foods',
    type: 'folder',
    size: '2.54gb',
    date: '19 Feb 2024',
    time: '12:50 PM',
    shared: ['/images/avatar/avatar-3.png', '/images/avatar/avatar-5.png', '/images/avatar/avatar-4.png'],
    checked: false
  },
  {
    id: 4,
    isFav: false,
    title: 'Sports',
    type: 'folder',
    size: '2.54gb',
    date: '19 Feb 2024',
    time: '12:50 PM',
    shared: ['/images/avatar/avatar-3.png', '/images/avatar/avatar-5.png'],
    checked: false
  },
  {
    id: 5,
    isFav: false,
    title: 'Training',
    type: 'folder',
    size: '2.54gb',
    date: '19 Feb 2024',
    time: '12:50 PM',
    shared: ['/images/avatar/avatar-3.png'],
    checked: false
  },
  {
    id: 6,
    isFav: false,
    title: 'Work',
    type: 'folder',
    size: '2.54gb',
    date: '19 Feb 2024',
    time: '12:50 PM',
    shared: ['/images/avatar/avatar-3.png', '/images/avatar/avatar-5.png', '/images/avatar/avatar-4.png'],
    checked: false
  },
  {
    id: 7,
    isFav: false,
    title: 'Q1_Report.mp4',
    type: 'mp4',
    size: '540mb',
    date: '10 Feb 2024',
    time: '1:50 PM',
    shared: ['/images/avatar/avatar-5.png', '/images/avatar/avatar-4.png'],
    checked: false,
    icon: 'las la-file-video text-secondary-300 text-2xl'
  },
  {
    id: 8,
    isFav: false,
    title: 'Photography.jpg',
    type: 'jpg',
    size: '50mb',
    date: '28 Feb 2024',
    time: '3:54 PM',
    shared: ['/images/avatar/avatar-5.png'],
    checked: false,
    icon: 'las la-file-image text-success-300 text-2xl'
  },
  {
    id: 9,
    isFav: false,
    title: 'client_feedback.docx',
    type: 'docx',
    size: '5mb',
    date: '28 Mar 2024',
    time: '3:44 PM',
    shared: ['/images/avatar/avatar-2.png', '/images/avatar/avatar-5.png'],
    checked: false,
    icon: 'las la-file-word text-error-300 text-2xl'
  },
  {
    id: 10,
    isFav: false,
    title: 'Innovation Engine.ppt',
    type: 'ppt',
    size: '3mb',
    date: '21 Feb 2024',
    time: '3:54 PM',
    shared: ['/images/avatar/avatar-5.png', '/images/avatar/avatar-3.png', '/images/avatar/avatar-1.png'],
    checked: false,
    icon: 'las la-file-powerpoint text-error-300 text-2xl'
  },
  {
    id: 11,
    isFav: false,
    title: 'Q3_report.csv',
    type: 'csv',
    size: '13mb',
    date: '25 Feb 2024',
    time: '3:54 PM',
    shared: ['/images/avatar/avatar-3.png', '/images/avatar/avatar-1.png'],
    checked: false,
    icon: 'las la-file-csv text-info-300 text-2xl'
  },
  {
    id: 12,
    isFav: false,
    title: 'Q1_Report.mp4',
    type: 'mp4',
    size: '540mb',
    date: '10 Feb 2024',
    time: '1:50 PM',
    shared: ['/images/avatar/avatar-5.png', '/images/avatar/avatar-4.png'],
    checked: false,
    icon: 'las la-file-video text-secondary-300 text-2xl'
  },
  {
    id: 13,
    isFav: false,
    title: 'Photography.jpg',
    type: 'jpg',
    size: '50mb',
    date: '28 Feb 2024',
    time: '3:54 PM',
    shared: ['/images/avatar/avatar-5.png'],
    checked: false,
    icon: 'las la-file-image text-success-300 text-2xl'
  },
  {
    id: 14,
    isFav: false,
    title: 'client_feedback.docx',
    type: 'docx',
    size: '5mb',
    date: '28 Mar 2024',
    time: '3:44 PM',
    shared: ['/images/avatar/avatar-2.png', '/images/avatar/avatar-5.png'],
    checked: false,
    icon: 'las la-file-word text-error-300 text-2xl'
  },
  {
    id: 15,
    isFav: false,
    title: 'Innovation Engine.ppt',
    type: 'ppt',
    size: '3mb',
    date: '21 Feb 2024',
    time: '3:54 PM',
    shared: ['/images/avatar/avatar-5.png', '/images/avatar/avatar-3.png', '/images/avatar/avatar-1.png'],
    checked: false,
    icon: 'las la-file-powerpoint text-error-300 text-2xl'
  },
  {
    id: 16,
    isFav: false,
    title: 'Q3_report.csv',
    type: 'csv',
    size: '13mb',
    date: '25 Feb 2024',
    time: '3:54 PM',
    shared: ['/images/avatar/avatar-3.png', '/images/avatar/avatar-1.png'],
    checked: false,
    icon: 'las la-file-csv text-info-300 text-2xl'
  }
]

const FileManager = () => {
  const [activeTab, setActiveTab] = useState<'list' | 'menu'>('list')
  const [newFolderModal, setNewFolderModal] = useState<boolean>(false)
  const [newFileModal, setNewFileModal] = useState<boolean>(false)
  const [sidebar, setSidebar] = useState(false)
  const [selectedFile, setSelectedFile] = useState<any>(filesfolderList[0])
  const [tags, setTags] = useState(true)
  const [properties, setProperties] = useState(true)
  const [shareWith, setShareWith] = useState(false)
  const [filesfolder, setFilesfolder] = useState(filesfolderList)
  const [startDate, setStartDate] = useState(new Date())

  const handleFileClick = (id: number) => {
    const file = filesfolderList.find((file) => file.id === id)
    setSelectedFile(file)
    setSidebar(true)
  }

  const handleFav = (title: string) => {
    const updatedFolders = filesfolder.map((folder) => {
      if (folder.title === title) {
        return { ...folder, isFav: !folder.isFav }
      }
      return folder
    })
    setFilesfolder(updatedFolders)
  }

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setFilesfolder((prevInvoices) => prevInvoices.map((invoice) => ({ ...invoice, checked })))
    } else {
      setFilesfolder((prevInvoices) => prevInvoices.map((invoice) => (invoice.id === Number(name) ? { ...invoice, checked } : invoice)))
    }
  }

  const isAllChecked = () => {
    return filesfolder.every((item) => item.checked === true)
  }
  return (
    <>
      <div className="space-y-4 xxl:space-y-6">
        <BreadCrumb title="File Manager" items={['Pages', 'File Manager']} />

        <div className="white-box">
          <div className="flex justify-between items-center bb-dashed-n30">
            <h4>File Manager</h4>
            <button className="btn-primary-outlined">
              <i className="las la-upload"></i> Upload
            </button>
          </div>

          <div className="flex justify-between flex-wrap gap-5 items-center bb-dashed-n30">
            <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
              <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
              <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                <i className="las la-search text-2xl"></i>
              </button>
            </form>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 font-semibold">
                <DatePicker selected={startDate} onChange={(date) => setStartDate(date as Date)} />
              </div>

              <div className="relative max-w-max w-full">
                <CustomSelect
                  options={[
                    { label: 'All Type', value: 'All Type' },
                    { label: 'Folder', value: 'Folder' },
                    { label: 'Image', value: 'Image' },
                    { label: 'Powerpoint', value: 'Powerpoint' },
                    { label: 'Zip', value: 'Zip' },
                    { label: 'Audio', value: 'Audio' },
                    { label: 'Video', value: 'Video' },
                    { label: 'Excel', value: 'Excel' },
                    { label: 'Word', value: 'Word' }
                  ]}
                />
              </div>

              <div className="p-2 border border-neutral-30 dark:border-neutral-500 rounded-lg flex gap-2">
                <button onClick={() => setActiveTab('menu')} className={`size-9 flex items-center rounded-lg justify-center text-2xl ${activeTab === 'menu' ? 'bg-primary-300/10 text-primary-300' : ''}`}>
                  <i className="las la-border-all"></i>
                </button>
                <button onClick={() => setActiveTab('list')} className={`size-9 flex items-center rounded-lg justify-center text-2xl ${activeTab === 'list' ? 'bg-primary-300/10 text-primary-300' : ''}`}>
                  <i className="las la-align-left"></i>
                </button>
              </div>
            </div>
          </div>

          {activeTab === 'menu' ? (
            <div className="flex flex-col gap-4 xxl:gap-6">
              <div className="n20-box overflow-x-hidden">
                <div className="flex justify-between items-center bb-dashed-n30">
                  <div className="flex items-center gap-4">
                    <h4>Folders</h4>
                    <button onClick={() => setNewFolderModal(true)} className="size-7 rounded-full bg-primary-300 text-neutral-0 f-center">
                      <i className="las la-plus text-lg"></i>
                    </button>
                    <Modal isOpen={newFolderModal} onClose={() => setNewFolderModal(false)} title="Create New Folder">
                      <div className="form-input">
                        <input type="text" id="folder_name" placeholder="Folder" />
                        <label htmlFor="folder_name">Folder Name</label>
                      </div>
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
                <div className="overflow-x-auto">
                  <div className="grid grid-cols-12 gap-4 xxl:gap-6">
                    {filesfolder
                      .filter((file) => file.type === 'folder')
                      .map(({ id, title, isFav, size }) => (
                        <div key={id} className="white-box col-span-12 md:col-span-6 lg:col-span-4 xxxl:col-span-3">
                          <div className="flex justify-between items-start mb-4 xl:mb-6">
                            <img onClick={() => handleFileClick(id)} className="cursor-pointer" src="/images/folder.png" alt="" />
                            <div className="flex gap-4">
                              <button onClick={() => handleFav(title)} className="size-8 rounded-full hover:bg-neutral-40 hover:dark:bg-neutral-500 duration-300 f-center">
                                <i className={`text-xl ${isFav ? 'las la-star text-warning-300' : 'lar la-star'}`}></i>
                              </button>
                              <FolderDropdown />
                            </div>
                          </div>
                          <div onClick={() => handleFileClick(id)} className="cursor-pointer">
                            <h5 className="mb-3">{title}</h5>
                            <p className="mb-5">{size} • 200 files</p>
                            <div className="flex items-center">
                              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-1.png" alt="" />
                              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-2.png" alt="" />
                              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-3.png" alt="" />
                              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-4.png" alt="" />
                              <div className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3 bg-primary-300 font-semibold text-neutral-0 m-text f-center">9+</div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              <div className="n20-box">
                <div className="flex justify-between items-center bb-dashed-n30">
                  <div className="flex items-center gap-4">
                    <h4>Recent Files</h4>
                    <button onClick={() => setNewFileModal(true)} className="size-7 rounded-full bg-primary-300 text-neutral-0 f-center">
                      <i className="las la-plus text-lg"></i>
                    </button>
                    <Modal isOpen={newFileModal} onClose={() => setNewFileModal(false)} title="Upload New File">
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
                <div className="grid grid-cols-12 gap-4 xxl:gap-6">
                  {filesfolder
                    .filter((file) => file.type !== 'folder')
                    .map(({ id, title, isFav, size, icon, shared }) => (
                      <div key={id} className="white-box col-span-12 md:col-span-6 xl:col-span-4 xxl:col-span-3">
                        <div className="flex justify-between items-start mb-4 xl:mb-6">
                          <div onClick={() => handleFileClick(id)} className="size-14 cursor-pointer flex rounded-lg items-center justify-center border border-primary-300/60 text-primary-300">
                            <i className={`${icon} text-3xl`}></i>
                          </div>
                          <div className="flex gap-4">
                            <button onClick={() => handleFav(title)} className="size-8 rounded-full hover:bg-neutral-40 hover:dark:bg-neutral-500 duration-300 f-center">
                              <i className={`text-xl ${isFav ? 'las la-star text-warning-300' : 'lar la-star'}`}></i>
                            </button>
                            <FolderDropdown />
                          </div>
                        </div>
                        <div onClick={() => handleFileClick(id)} className="cursor-pointer">
                          <h5 className="mb-3">{title}</h5>
                          <p className="mb-5">{size} • 200 files</p>
                          <div className="flex items-center">
                            {shared.map((user, userIndex) => (
                              <img key={userIndex} className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src={user} alt="" />
                            ))}
                            {shared.length > 2 ? <div className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3 bg-primary-300 font-semibold text-neutral-0 m-text f-center">+</div> : null}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full whitespace-nowrap">
                <thead className="text-left">
                  <tr className="bg-neutral-20 dark:bg-neutral-903">
                    <th className="px-6 py-4 w-[72px] duration-300">
                      <label htmlFor="checkbox2" className="option">
                        <input type="checkbox" name="select-all" id="checkbox2" checked={isAllChecked()} onChange={handleSelect} aria-checked="false" />
                        <span className="checkbox primary"></span>
                      </label>
                    </th>
                    <th className="px-6 py-4 duration-300">Name</th>
                    <th className="px-6 py-4 duration-300">Size</th>
                    <th className="px-6 py-4 duration-300">Type</th>
                    <th className="px-6 py-4 duration-300">Modified</th>
                    <th className="px-6 py-4 duration-300">Shared</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filesfolder.map(({ id, title, icon, checked, date, shared, size, time, type }) => (
                    <tr key={id} className={`${checked ? 'bg-neutral-20 dark:bg-neutral-903' : ''} border-b border-neutral-30 duration-300 dark:border-neutral-500`}>
                      <td className="px-6 py-3.5 w-[72px]">
                        <label className="option">
                          <input type="checkbox" checked={checked} name={id.toString()} onChange={handleSelect} aria-checked="false" />
                          <span className="checkbox primary"></span>
                        </label>
                      </td>
                      <td className="px-6 py-3.5">
                        <div onClick={() => handleFileClick(id)} className="flex cursor-pointer items-center gap-3">
                          {type === 'folder' ? <img width={24} height={24} src="/images/folder.png" alt="" /> : <i className={`${icon} text-2xl`}></i>}
                          <p className="m-text font-medium">{title}</p>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="m-text">{size}</span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="m-text">{type}</span>
                      </td>
                      <td className="px-6 py-3.5">
                        <div>
                          <p className="m-text font-medium mb-1">{date}</p>
                          <span className="text-xs">{time}</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center">
                          {shared.map((user, index) => (
                            <img key={index} className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src={user} alt="" />
                          ))}
                          {shared.length > 2 ? <div className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3 bg-primary-300 font-semibold text-neutral-0 text-xs f-center">2+</div> : null}
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-3">
                          <button className="text-xl"></button>
                          <VerticalOptions />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-end whitespace-nowrap">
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
          )}
        </div>
      </div>

      {sidebar && (
        <div>
          <div onClick={() => setSidebar(false)} className="inset-0 fixed bg-black bg-opacity-60 duration-300 z-[29]"></div>
          <div className="w-[312px] sm:w-[500px] duration-300 fixed h-full top-0 right-0 bottom-0 z-30 p-4 md:p-6 xxl:p-8 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center bb-dashed-n30">
              <h4 className="text-2xl font-semibold">View Info</h4>
              <div className="flex gap-4 items-center shrink-0 text-2xl">
                <button className="size-8 rounded-full hover:bg-neutral-40 hover:dark:bg-neutral-500 duration-300 f-center"></button>
                <button onClick={() => setSidebar(false)}>
                  <i className="las la-times"></i>
                </button>
              </div>
            </div>

            <div className="bb-dashed-n30">
              {selectedFile.type == 'folder' ? (
                <img width={80} src="/images/folder.png" alt="" />
              ) : (
                <span className={`size-14 shrink-0 xxl:size-[76px] flex justify-center ${selectedFile.bgColor} items-center rounded-lg border ${selectedFile.borderColor} ${selectedFile.textColor} mb-4 xxl:mb-6`}>
                  <i className={`${selectedFile.icon} text-3xl xxl:text-4xl`}></i>
                </span>
              )}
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
                    defaultValue={[
                      { label: 'Tag 1', value: 'tag1' },
                      { label: 'Tag 2', value: 'tag2' },
                      { label: 'Tag 3', value: 'tag3' }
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

export default FileManager

const FolderDropdown = () => {
  const [deleteModal, setDeleteModal] = useState<boolean>(false)
  const [editModal, setEditModal] = useState<boolean>(false)
  const [shareModal, setShareModal] = useState<boolean>(false)
  const [dropDown, setDropDown] = useState<boolean>(false)
  return (
    <OutsideClickHandler onOutsideClick={() => setDropDown(false)}>
      <div className="relative flex justify-center">
        <i onClick={() => setDropDown(!dropDown)} className="las la-ellipsis-v cursor-pointer text-2xl"></i>
        <ul className={`horiz-option ${dropDown ? 'show' : 'hide'}`}>
          <li>
            <span className="flex items-center gap-2 cursor-pointer rounded px-3 py-2 text-sm leading-normal duration-300 hover:bg-primary-50 dark:hover:bg-neutral-903">
              <i className="las la-link text-xl"></i> Copy Link
            </span>
          </li>
          <li>
            <span onClick={() => setShareModal(!shareModal)} className="flex items-center gap-2 cursor-pointer rounded px-3 py-2 text-sm leading-normal duration-300 hover:bg-primary-50 dark:hover:bg-neutral-903">
              <i className="las la-share-alt-square text-xl"></i> Share
            </span>
            <Modal isOpen={shareModal} title="Share With" onClose={() => setShareModal(false)}>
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
                <button onClick={() => setShareModal(false)} className="flex gap-4">
                  <i className="las la-link text-xl"></i> <span className="h6">Copy Link</span>
                </button>
                <button className="btn-primary-outlined">Close</button>
              </div>
            </Modal>
          </li>
          <li>
            <span onClick={() => setEditModal(!editModal)} className="flex items-center gap-2 cursor-pointer rounded px-3 py-2 text-sm leading-normal duration-300 hover:bg-primary-50 dark:hover:bg-neutral-903">
              <i className="las la-pen text-xl"></i> Edit
            </span>
            <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Folder">
              <div className="form-input">
                <input type="text" value="Folder Name" id="file" placeholder="Folder" />
                <label htmlFor="file">Folder Name</label>
              </div>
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
          </li>
          <li>
            <span onClick={() => setDeleteModal(!deleteModal)} className="flex items-center gap-2 cursor-pointer rounded px-3 py-2 text-sm leading-normal duration-300 hover:bg-primary-50 dark:hover:bg-neutral-903">
              <i className="las la-trash text-xl"></i> Delete
            </span>
            <Modal isOpen={deleteModal} onClose={() => setDeleteModal(false)} title="Delete Folder">
              <div className="p-5 text-center">
                <div className="mx-auto w-fit rounded-full bg-error-300/10 p-4 text-error-300 ring-2 ring-error-300/50">
                  <i className="las la-trash text-5xl"></i>
                </div>
                <div className="mx-auto mt-5 text-base sm:w-3/4">Are you sure you want to delete?</div>
                <div className="mt-8 f-center">
                  <button type="button" className="btn-error-outlined xl:py-2 xl:px-5">
                    Cancel
                  </button>
                  <button type="button" className="btn-primary ltr:ml-4 rtl:mr-4 xl:py-2 xl:px-5">
                    Delete
                  </button>
                </div>
              </div>
            </Modal>
          </li>
        </ul>
      </div>
    </OutsideClickHandler>
  )
}
