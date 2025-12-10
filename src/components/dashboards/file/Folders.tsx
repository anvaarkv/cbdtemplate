import Modal from '@/components/shared/Modal'
import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'

const Folders = () => {
  const [newFolder, setNewFolder] = useState(false)
  const folders = [
    { title: 'Projects', fav: true },
    { title: 'Documents', fav: false },
    { title: 'Work', fav: false },
    { title: 'Training', fav: false }
  ]
  const [folderList, setFolderList] = useState(folders)
  const toggleFav = (title: string) => {
    setFolderList(
      folderList.map((folder) => {
        if (folder.title === title) {
          return { ...folder, fav: !folder.fav }
        }
        return folder
      })
    )
  }

  return (
    <div className="white-box overflow-x-hidden">
      <div className="flex justify-between items-center bb-dashed-n30">
        <div className="flex items-center gap-4">
          <h4>Folders</h4>
          <button onClick={() => setNewFolder(true)} className="size-7 rounded-full bg-primary-300 text-neutral-0 f-center">
            <i className="las la-plus text-lg"></i>
          </button>
          <Modal isOpen={newFolder} title="New Folder" onClose={() => setNewFolder(false)}>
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
        <div className="flex gap-4 xxl:gap-6 min-w-max w-full">
          {folderList.map((folder) => (
            <div key={folder.title} className="n30-box min-w-[250px] md:min-w-[300px] w-full">
              <div className="flex justify-between items-start mb-4 xl:mb-6">
                <img src="/images/folder.png" alt="" />
                <div className="flex gap-4">
                  <button onClick={() => toggleFav(folder.title)} className="size-8 text-warning-300 rounded-full hover:bg-neutral-40 hover:dark:bg-neutral-500 duration-300 f-center">
                    {folder.fav ? <i className="las la-star text-lg"></i> : <i className="lar la-star text-lg"></i>}
                  </button>
                  <VerticalOptions />
                </div>
              </div>
              <h4 className="mb-3">{folder.title}</h4>
              <p className="mb-5">1.12 Gb • 200 files</p>
              <div className="flex items-center">
                <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-1.png" alt="" />
                <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-2.png" alt="" />
                <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-3.png" alt="" />
                <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-4.png" alt="" />
                <div className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3 bg-primary-300 font-semibold text-neutral-0 text-xs f-center">9+</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Folders
