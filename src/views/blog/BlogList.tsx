import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Dropdown from '@/components/shared/Dropdown'
import PaginationCenter from '@/components/shared/PaginationCenter'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const list = [
  { id: 1, title: 'Confessions of a Boot Addict...', status: 'Published', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-1.png', date: '24/05/24' },
  { id: 2, title: 'How to Make Your Own Soap at Home', status: 'Draft', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-2.png', date: '25/05/24' },
  { id: 3, title: 'The Power of Positive Thinking', status: 'Published', img: '/images/blog/blog-11.png', writerImg: '/images/avatar/avatar-3.png', date: '26/05/24' },
  { id: 4, title: 'A Journey Through the Ancient Cities of Greece', status: 'Draft', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-4.png', date: '27/05/24' },
  { id: 5, title: 'The Secret Garden of Painting', status: 'Published', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-5.png', date: '28/05/24' },
  { id: 6, title: 'Exploring the World of Fashion Design', status: 'Draft', img: '/images/blog/blog-11.png', writerImg: '/images/avatar/avatar-6.png', date: '29/05/24' },
  { id: 7, title: 'The Art of Wood Carving', status: 'Published', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-7.png', date: '30/05/24' },
  { id: 8, title: 'Culinary Adventures in Exotic Lands', status: 'Draft', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-8.png', date: '31/05/24' },
  { id: 9, title: 'The Joy of Gardening', status: 'Published', img: '/images/blog/blog-11.png', writerImg: '/images/avatar/avatar-9.png', date: '01/06/24' },
  { id: 10, title: 'Mastering the Craft of Pottery', status: 'Draft', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-1.png', date: '02/06/24' },
  { id: 11, title: 'The World of Wine Appreciation', status: 'Published', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-2.png', date: '03/06/24' },
  { id: 12, title: 'Exploring the Mysteries of Ancient Civilizations', status: 'Draft', img: '/images/blog/blog-11.png', writerImg: '/images/avatar/avatar-3.png', date: '04/06/24' },
  { id: 13, title: 'The Art of Calligraphy', status: 'Published', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-4.png', date: '05/06/24' },
  { id: 14, title: 'Journeys in the Land of Music', status: 'Draft', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-5.png', date: '06/06/24' },
  { id: 15, title: 'The Secrets of Successful Entrepreneurship', status: 'Published', img: '/images/blog/blog-11.png', writerImg: '/images/avatar/avatar-6.png', date: '07/06/24' },
  { id: 16, title: 'The World of Photography', status: 'Draft', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-7.png', date: '08/06/24' },
  { id: 17, title: 'Exploring the Realms of Fiction', status: 'Published', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-8.png', date: '09/06/24' },
  { id: 18, title: 'The Art of Jewelry Making', status: 'Draft', img: '/images/blog/blog-11.png', writerImg: '/images/avatar/avatar-9.png', date: '10/06/24' },
  { id: 19, title: 'Adventures in the Great Outdoors', status: 'Published', img: '/images/blog/blog-9.png', writerImg: '/images/avatar/avatar-1.png', date: '11/06/24' },
  { id: 20, title: 'The World of Fashion Illustration', status: 'Draft', img: '/images/blog/blog-10.png', writerImg: '/images/avatar/avatar-2.png', date: '12/06/24' }
]
const BlogList = () => {
  const [blogs, setBlogs] = useState(list)
  const [activeTab, setActiveTab] = useState('all')

  const filterBlog = (status: string) => {
    setActiveTab(status)
    if (status == 'all') {
      setBlogs(list)
    } else {
      setBlogs(list.filter((blog) => blog.status === status))
    }
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Blog List" items={['Blog', 'List']} />

      <div className="white-box">
        <div className="bb-dashed-n30 flex justify-between items-center">
          <h4>Blog List</h4>
          <Link to="/create-blog" className="btn-primary-outlined">
            <i className="las la-plus-circle text-xl"></i> New Post
          </Link>
        </div>
        <div className="bb-dashed-n30 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex max-w-max flex-wrap gap-4 rounded-xl md:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            {['all', 'Published', 'Draft'].map((status, index) => (
              <button key={index} onClick={() => filterBlog(status)} className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab == status ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}>
                {status}
              </button>
            ))}
          </div>
          <CustomSelect
            options={[
              { label: 'All', value: 'all' },
              { label: 'Published', value: 'Published' },
              { label: 'Draft', value: 'Draft' }
            ]}
            defaultValue={{ label: 'All', value: 'all' }}
          />
        </div>
        <div className="bb-dashed-n30 grid grid-cols-12 gap-4 xxl:gap-6">
          {blogs.map(({ id, title, status, img, writerImg, date }) => {
            return (
              <div key={id} className="col-span-12 lg:col-span-6">
                <div className="rounded-xl n20-box !p-2 4xl:!p-3 sm:gap-4 grid grid-cols-2 items-center">
                  <div className="relative col-span-2 sm:col-span-1 h-full">
                    <img src={img} className="rounded-xl w-full h-full object-cover object-center" alt="" />
                    <img src={writerImg} width="48" className="rounded-full absolute top-3 right-3" alt="" />
                    <span className="rounded-xl bg-error-300 text-neutral-0 text-sm px-4 xl:px-6 py-2 absolute bottom-3 left-3">{date}</span>
                  </div>
                  <div className="flex flex-col justify-between max-sm:mt-4 col-span-2 sm:col-span-1">
                    <div className="flex flex-col mb-3">
                      <div className="flex justify-between items-center mb-5">
                        {status == 'Published' ? <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-300/10 border border-neutral-30 dark:border-neutral-500">Published</span> : <span className="py-2 px-5 rounded-3xl text-xs text-neutral-100 dark:text-neutral-50 bg-neutral-40 dark:bg-neutral-400 border border-neutral-30 dark:border-neutral-500">Draft</span>}
                        <button className="size-9 rounded-full border hover:bg-neutral-40 dark:hover:bg-neutral-600 duration-300 border-neutral-30 dark:border-neutral-500 f-center">
                          <Dropdown>
                            <li>
                              <Link to="/blog-details" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                                <i className="las la-eye text-xl"></i> View
                              </Link>
                            </li>
                            <li>
                              <Link to="/edit-blog" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                                <i className="las la-pen text-xl"></i> Edit
                              </Link>
                            </li>
                            <li>
                              <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                                <i className="las la-trash text-xl"></i> Delete
                              </span>
                            </li>
                          </Dropdown>
                        </button>
                      </div>
                      <Link to="/blog-details" className="mb-2 lg:mb-4 h4 leading-tight max-two-line">
                        {title}
                      </Link>
                      <div className="flex gap-2 xxl:gap-3 4xl:gap-4 flex-wrap mb-4">
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-thumbs-up text-xl"></i>
                          </button>
                          9.3k
                        </div>
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-comment text-xl"></i>
                          </button>
                          1.3k
                        </div>
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-share-alt-square text-xl"></i>
                          </button>
                          16.3k
                        </div>
                      </div>
                      <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                        Read Blog <i className="las la-arrow-right text-lg"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />
      </div>
    </div>
  )
}

export default BlogList
