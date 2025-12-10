import { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const NewPost = () => {
  const [value, setValue] = useState('')

  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Add New Post</h4>
      <ReactQuill theme="snow" value={value} onChange={setValue} />
      <div className="mt-4 xl:mt-6 flex gap-4 flex-wrap justify-between items-center">
        <div className="flex gap-4">
          <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-10 border border-neutral-40 dark:border-neutral-500 f-center">
            <i className="las la-smile text-2xl"></i>
          </button>
          <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-10 border border-neutral-40 dark:border-neutral-500 f-center">
            <i className="las la-camera text-2xl"></i>
          </button>
          <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-10 border border-neutral-40 dark:border-neutral-500 f-center">
            <i className="las la-image text-2xl"></i>
          </button>
          <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-10 border border-neutral-40 dark:border-neutral-500 f-center">
            <i className="las la-video text-2xl"></i>
          </button>
          <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-10 border border-neutral-40 dark:border-neutral-500 f-center">
            <i className="lab la-google-drive text-2xl"></i>
          </button>
        </div>
        <button className="btn-primary">Post Now</button>
      </div>
    </div>
  )
}

export default NewPost
