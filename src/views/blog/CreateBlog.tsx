import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import PhotoUpload from '@/components/upload/PhotoUpload'
import { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const CreateBlog = () => {
  const [value, setValue] = useState('')

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Create Blog" items={['Blog', 'Create']} />

      {/* create blog */}
      <div className="white-box">
        <h4 className="bb-dashed-n30">Create a new Blog</h4>
        <div className="flex flex-col gap-4 xxl:gap-6">
          <div>
            <h5 className="mb-2">Details</h5>
            <p className="s-text mb-5 xl:mb-8">Title, short description, image...</p>
            <div className="form-input mb-4 xl:mb-6">
              <input type="text" id="post_name" placeholder="Name" />
              <label htmlFor="post_name">Post Title</label>
            </div>
            <div className="form-input mb-4 xl:mb-6">
              <textarea id="sub-desc" rows={4} placeholder="Say something"></textarea>
              <label htmlFor="sub-desc" className="textarea">
                Sub Description
              </label>
            </div>
            <p className="l-text font-medium mb-4">Content</p>
            <section className="mb-4 xl:mb-6">
              <ReactQuill theme="snow" value={value} onChange={setValue} />
            </section>
            <p className="l-text font-medium mb-4">Cover Image</p>
            <PhotoUpload />
          </div>

          <div>
            <h5 className="mb-2">Properties</h5>
            <p className="s-text mb-5 xl:mb-8">Additional functions and attributes...</p>
            <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6">
              {/* <!-- Tags --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti={true}
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Fashion', value: 'fashion' },
                    { label: 'Beauty', value: 'beauty' },
                    { label: 'Lifestyle', value: 'lifestyle' },
                    { label: 'Travel', value: 'travel' },
                    { label: 'Food', value: 'food' },
                    { label: 'Health', value: 'health' },
                    { label: 'Fitness', value: 'fitness' },
                    { label: 'Technology', value: 'technology' },
                    { label: 'Design', value: 'design' },
                    { label: 'Marketing', value: 'marketing' }
                  ]}
                />
              </div>
              {/* <!-- Meta title --> */}
              <div className="form-input col-span-2">
                <input type="text" id="meta_title" placeholder="Meta Title" />
                <label htmlFor="meta_title">Meta Title</label>
              </div>

              {/* <!-- Meta desc --> */}
              <div className="form-input col-span-2">
                <textarea id="meta-desc" rows={4} placeholder="Meta Description"></textarea>
                <label htmlFor="meta-desc" className="textarea">
                  Meta Description
                </label>
              </div>
              {/* <!-- meta keywords --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti={true}
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Technology', value: 'technology' },
                    { label: 'Design', value: 'design' },
                    { label: 'Marketing', value: 'marketing' },
                    { label: 'Trending', value: 'trending' },
                    { label: 'Fashion', value: 'fashion' },
                    { label: 'Beauty', value: 'beauty' },
                    { label: 'Lifestyle', value: 'lifestyle' },
                    { label: 'Travel', value: 'travel' },
                    { label: 'Food', value: 'food' },
                    { label: 'Health', value: 'health' },
                    { label: 'Fitness', value: 'fitness' }
                  ]}
                />
              </div>
              <div className="col-span-2">
                <label htmlFor="enable-comment" className="switch flex">
                  <input id="enable-comment" type="checkbox" />
                  <span className="inner primary"></span>
                  Enable Comments
                </label>
              </div>
              <div className="col-span-2">
                <label htmlFor="publish" className="switch flex">
                  <input id="publish" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                  Publish
                </label>
              </div>
            </div>
          </div>

          <div className="col-span-2 flex gap-4">
            <button className="btn-primary">Create Post</button>
            <button className="btn-primary-outlined">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateBlog
