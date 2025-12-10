import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import PaginationCenter from '@/components/shared/PaginationCenter'
import { Link } from 'react-router-dom'

const Posts = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Posts" items={['Pages', 'Posts']} />

      {/* blogs */}
      <div className="white-box">
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:justify-between items-center mb-7 lg:mb-10">
          <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
            <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
            <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
              <i className="las la-search text-2xl"></i>
            </button>
          </form>
          <div className="flex items-center gap-3">
            <span>Sort By : </span>
            <CustomSelect
              options={[
                { label: 'Latest', value: 'latest' },
                { label: 'Oldest', value: 'oldest' },
                { label: 'Most Viewed', value: 'most-viewed' }
              ]}
            />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4 lg:gap-6 mb-6 xl:mb-10">
          <div className="col-span-12 lg:col-span-8 xxl:col-span-6">
            <div className="rounded-xl centered-slide-overlay">
              <img src="/images/blog/blog-1.png" className="rounded-xl w-full min-h-[300px] object-cover object-center" alt="" />
              <div className="absolute inset-0 p-6 xl:p-8 flex flex-col z-[3] justify-between">
                <div className="flex justify-between grow items-start">
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex gap-4 mb-4">
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-thumbs-up text-xl"></i>
                      </button>
                      9.3k
                    </div>
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-comment text-xl"></i>
                      </button>
                      1.3k
                    </div>
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-share-alt-square text-xl"></i>
                      </button>
                      16.3k
                    </div>
                  </div>
                  <Link to="/blog-details" className="text-neutral-0 h2 mb-3 xl:mb-6 !leading-tight">
                    5 Tips for Choosing the Perfect Pair of Boots for Fall
                  </Link>
                  <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                    Read Blog <i className="las la-arrow-right text-xl"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 xxl:col-span-3">
            <div className="rounded-xl centered-slide-overlay">
              <img src="/images/blog/blog-2.png" className="rounded-xl w-full" alt="" />
              <div className="absolute inset-0 p-3 sm:p-4 xl:p-6 flex flex-col z-[3] justify-between">
                <div className="flex justify-between grow items-start">
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex gap-4 mb-4">
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-thumbs-up text-xl"></i>
                      </button>
                      9.3k
                    </div>
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-comment text-xl"></i>
                      </button>
                      1.3k
                    </div>
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-share-alt-square text-xl"></i>
                      </button>
                      16.3k
                    </div>
                  </div>
                  <Link to="/blog-details" className="text-neutral-0 mb-3 h4 xl:mb-6 leading-tight max-two-line">
                    Confessions of a Boot Addict: How I Ended...
                  </Link>
                  <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                    Read Blog <i className="las la-arrow-right text-xl"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 xxl:col-span-3">
            <div className="rounded-xl centered-slide-overlay">
              <img src="/images/blog/blog-3.png" className="rounded-xl w-full" alt="" />
              <div className="absolute inset-0 p-3 sm:p-4 xl:p-6 flex flex-col z-[3] justify-between">
                <div className="flex justify-between grow items-start">
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex gap-4 mb-4">
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-thumbs-up text-xl"></i>
                      </button>
                      9.3k
                    </div>
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-comment text-xl"></i>
                      </button>
                      1.3k
                    </div>
                    <div className="flex items-center gap-2 text-neutral-0">
                      <button>
                        <i className="las la-share-alt-square text-xl"></i>
                      </button>
                      16.3k
                    </div>
                  </div>
                  <Link to="/blog-details" className="text-neutral-0 h4 mb-3 xl:mb-6 leading-tight max-two-line">
                    How My Favorite Pair of Boots Helped...
                  </Link>
                  <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                    Read Blog <i className="las la-arrow-right text-xl"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 4xl:grid-cols-4 gap-4 xxl:gap-6">
            <div>
              <div className="rounded-xl white-box !p-2 xxl:!p-3">
                <div className="relative">
                  <img src="/images/blog/blog-4.png" className="rounded-xl w-full" alt="" />
                  <div className="flex justify-between grow items-start absolute inset-0 p-3 z-[3]">
                    <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                    <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                  </div>
                </div>
                <div className="sm:px-4 flex flex-col justify-between mt-4 lg:mt-6">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Exploring the Latest Innovations: Trends
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-xl white-box !p-2 xxl:!p-3">
                <div className="relative">
                  <img src="/images/blog/blog-5.png" className="rounded-xl w-full" alt="" />
                  <div className="flex justify-between grow items-start absolute inset-0 p-3 z-[3]">
                    <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                    <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                  </div>
                </div>
                <div className="sm:px-4 flex flex-col justify-between mt-4 lg:mt-6">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Reviews, and Insights in Technology Today
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-xl white-box !p-2 xxl:!p-3">
                <div className="relative">
                  <img src="/images/blog/blog-6.png" className="rounded-xl w-full" alt="" />
                  <div className="flex justify-between grow items-start absolute inset-0 p-3 z-[3]">
                    <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                    <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                  </div>
                </div>
                <div className="sm:px-4 flex flex-col justify-between mt-4 lg:mt-6">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Achieving Wellness: Practical Tips
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-xl white-box !p-2 xxl:!p-3">
                <div className="relative">
                  <img src="/images/blog/blog-7.png" className="rounded-xl w-full" alt="" />
                  <div className="flex justify-between grow items-start absolute inset-0 p-3 z-[3]">
                    <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full" alt="" />
                    <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5"> 24/04/24 </span>
                  </div>
                </div>
                <div className="sm:px-4 flex flex-col justify-between mt-4 lg:mt-6">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Healthier and Happier Life Journey
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-1 xxl:grid-cols-2 gap-4 xxl:gap-6">
            <div>
              <div className="rounded-xl white-box !p-3 sm:gap-4 grid grid-cols-2 items-center">
                <div className="relative col-span-2 sm:col-span-1">
                  <img src="/images/blog/blog-8.png" className="rounded-xl w-full h-full" alt="" />
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full absolute top-3 right-3" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5 absolute bottom-3 left-3"> 24/04/24 </span>
                </div>
                <div className="flex flex-col justify-between max-sm:mt-4 col-span-2 sm:col-span-1">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Confessions of a Boot Addict...
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-xl white-box !p-3 sm:gap-4 grid grid-cols-2 items-center">
                <div className="relative col-span-2 sm:col-span-1">
                  <img src="/images/blog/blog-9.png" className="rounded-xl w-full h-full" alt="" />
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full absolute top-3 right-3" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5 absolute bottom-3 left-3"> 24/04/24 </span>
                </div>
                <div className="flex flex-col justify-between max-sm:mt-4 col-span-2 sm:col-span-1">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Discovering Hidden Gems and Adventures Around
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-xl white-box !p-3 sm:gap-4 grid grid-cols-2 items-center">
                <div className="relative col-span-2 sm:col-span-1">
                  <img src="/images/blog/blog-10.png" className="rounded-xl w-full h-full" alt="" />
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full absolute top-3 right-3" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5 absolute bottom-3 left-3"> 24/04/24 </span>
                </div>
                <div className="flex flex-col justify-between max-sm:mt-4 col-span-2 sm:col-span-1">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Culinary Delights: Delicious Recipes, Cooking Tips
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-xl white-box !p-3 sm:gap-4 grid grid-cols-2 items-center">
                <div className="relative col-span-2 sm:col-span-1">
                  <img src="/images/blog/blog-11.png" className="rounded-xl w-full h-full" alt="" />
                  <img src="/images/avatar/avatar-1.png" width="48" className="rounded-full absolute top-3 right-3" alt="" />
                  <span className="rounded-lg bg-error-300 text-neutral-0 text-sm px-2.5 xl:px-4 py-1.5 absolute bottom-3 left-3"> 24/04/24 </span>
                </div>
                <div className="flex flex-col justify-between max-sm:mt-4 col-span-2 sm:col-span-1">
                  <div className="flex flex-col mb-3">
                    <div className="flex gap-4 mb-4">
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
                    <Link to="/blog-details" className="mb-3 xl:mb-6 h4 leading-tight max-two-line">
                      Style and Grace: Fashion Trends, Beauty Tips, and Lifestyle{' '}
                    </Link>
                    <Link to="/blog-details" className="flex items-center gap-2 text-primary-300 font-semibold">
                      Read Blog <i className="las la-arrow-right text-xl"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* pagination */}
      <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />
    </div>
  )
}

export default Posts
