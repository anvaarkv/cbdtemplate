import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import PaginationCenter from '@/components/shared/PaginationCenter'
import { Link } from 'react-router-dom'

const BlogDetails = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Blog Details" items={['Blog', 'Details']} />

      {/* blog details */}
      <div className="white-box">
        <div className="flex justify-between gap-4 flex-wrap items-center bb-dashed-n30">
          <h4>Blog Details</h4>
          <div className="flex items-center gap-4 xxl:gap-6">
            <Link to="/blog-details" className="size-11 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-40 dark:hover:bg-neutral-500 duration-300">
              <i className="las la-external-link-alt"></i>
            </Link>
            <Link to="/edit-blog" className="size-11 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-40 dark:hover:bg-neutral-500 duration-300">
              <i className="las la-pen"></i>
            </Link>
            <CustomSelect
              options={[
                { label: 'Draft', value: 'draft' },
                { label: 'Published', value: 'published' },
                { label: 'Archived', value: 'archived' }
              ]}
              defaultValue={{ label: 'Published', value: 'published' }}
            />
          </div>
        </div>

        {/* <!-- Blog Details --> */}
        <div className="max-w-[856px] mx-auto">
          <img src="/images/carousel/basic-caption-3.png" className="rounded-xl w-full" alt="" />
          <div className="flex justify-between gap-4 flex-wrap items-center mt-10 xl:mt-14 mb-6">
            <div className="flex gap-5">
              <div className="flex items-center gap-3">
                <img className="size-10 rounded-full" src="/images/users/user-s-1.png" alt="" />
                <p className="l-text font-medium">Bessie Cooper</p>
              </div>
              <span className="rounded-xl bg-error-300 text-neutral-0 shadow-custom-1 shadow-error-200 px-4 xl:px-6 py-3"> 24/04/24 </span>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 l-text">
                <button>
                  <i className="las la-thumbs-up text-xl"></i>
                </button>
                9.3k
              </div>
              <div className="flex items-center gap-2 l-text">
                <button>
                  <i className="las la-comment text-xl"></i>
                </button>
                1.3k
              </div>
              <div className="flex items-center gap-2 l-text">
                <button>
                  <i className="las la-share-alt-square text-xl"></i>
                </button>
                16.3k
              </div>
            </div>
          </div>
          <h2 className="mb-6">Exploring the Hidden Geme</h2>
          <p className="bb-dashed-n30 xl:pb-8 xl:mb-8">Are there any specific details you'd like me to help you with, like crafting blog titles, writing body text, coming up with blog post ideas, or anything else?</p>
          {/* <!-- Headings --> */}
          <div className="flex flex-col gap-4 xxl:gap-6 bb-dashed-n30 xl:pb-8 xl:mb-8">
            <h1>This is Heading H1</h1>
            <h2>This is Heading H2</h2>
            <h3>This is Heading H3</h3>
            <h4>This is Heading H4</h4>
            <h5>This is Heading H5</h5>
            <h6>This is Heading H6</h6>
          </div>
          <h3 className="mb-6">Paragraph</h3>
          <p className="mb-6 lg:mb-8">What is your blog about? (e.g., fashion, technology, travel, food, personal development). What specific topic will this blog post address within your main theme?. Who are you writing for? (e.g., young professionals, parents, tech enthusiasts, fitness enthusiasts). Do you want it to be informative, humorous, personal, inspirational, or something else?</p>
          <img src="/images/carousel/basic-caption-2.png" className="rounded-xl w-full mb-6 lg:mb-8" alt="" />
          <h5 className="mb-6">Use strong visuals</h5>
          <p className="mb-6">Include relevant images, infographics, or videos to enhance your content and break up the text. Ask questions, invite comments, and share calls to action to encourage interaction with your readers. Ensure your writing is free of grammatical errors and typos for a professional and polished presentation.</p>
          <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6 xl:mb-8">
            <img src="/images/carousel/center-mode-2.png" className="rounded-xl w-full col-span-2 md:col-span-1" alt="" />
            <img src="/images/carousel/center-mode-6.png" className="rounded-xl w-full col-span-2 md:col-span-1" alt="" />
          </div>
          <h6 className="mb-6">Blog Post Idea</h6>
          <p className="bb-dashed-n30 xl:pb-8 xl:mb-8">
            What specific topic are you currently working on? Knowing the theme will help me suggest relevant information and examples. Do you want your writing to be informative, humorous, personal, or something else? Do you have any existing content related to this topic, or are you starting from scratch? Sharing any outlines, drafts, or key points will give me context to build upon. Are there
            any particular aspects of the body text you're unsure about, like structuring the content, incorporating examples, or choosing the right tone?
          </p>
          <h4 className="mb-6">Focus on your target audience</h4>
          <p className="mb-6 xl:mb-8">
            Tailor your content to the needs, interests, and challenges of your readers. Use language and examples they understand and can relate to. Offer your readers something they don't already know or can't easily find elsewhere. This could be actionable advice, unique insights, or a different perspective on a familiar topic. Use subheadings, bullet points, and short paragraphs to make your
            content easy to scan and digest.
          </p>
          <p className="bb-dashed-n30 xl:pb-8 xl:mb-8">By providing more details, I can move beyond general tips and offer specific suggestions for your blog body text. Remember, the more information you share, the better I can tailor my assistance to your unique needs.</p>
          <div className="flex flex-wrap justify-between gap-5 items-center mb-10 xl:mb-14">
            <div className="flex items-center flex-wrap justify-center gap-5">
              <h6 className="flex items-center gap-3">
                Follow Us <i className="las la-arrow-right text-xl"></i>
              </h6>
              <ul className="flex gap-4">
                <li>
                  <a className="size-8 lg:size-10 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                    <i className="lab la-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a className="size-8 lg:size-10 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                    <i className="lab la-twitter"></i>
                  </a>
                </li>
                <li>
                  <a className="size-8 lg:size-10 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                    <i className="lab la-instagram"></i>
                  </a>
                </li>
                <li>
                  <a className="size-8 lg:size-10 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                    <i className="lab la-pinterest"></i>
                  </a>
                </li>
              </ul>
            </div>
            <div className="f-center flex-wrap gap-3 md:gap-5">
              <h6 className="flex items-center gap-3">
                Popular Tag <i className="las la-arrow-right text-xl"></i>
              </h6>
              <div className="flex gap-2 sm:gap-4">
                <a href="#" className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 l-text font-medium px-5 py-2">
                  Shoe
                </a>
                <a href="#" className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 l-text font-medium px-5 py-2">
                  Trending
                </a>
                <a href="#" className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 l-text font-medium px-5 py-2">
                  New
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="mb-6">
              Comments <span className="font-normal">(16)</span>
            </h4>
            <div className="form-input-filled mb-6">
              <textarea id="multiline6" rows={4} placeholder="Textfield"></textarea>
              <label htmlFor="multiline6" className="textarea">
                Write some of your comments
              </label>
            </div>
            <div className="flex flex-wrap gap-4 items-center justify-between bb-dashed-n30 xxl:mb-10 xxl:pb-10">
              <div className="flex items-center divide-x divide-neutral-30 dark:divide-neutral-500">
                <i className="las la-smile text-xl pr-2"></i>
                <i className="las la-image text-xl px-2"></i>
                <i className="las la-file text-xl px-2"></i>
                <i className="lab la-google-drive text-xl pl-2"></i>
              </div>
              <a href="#" className="btn-primary">
                Submit Comment
              </a>
            </div>

            {/* <!-- comment section --> */}
            <div className="flex gap-2 md:gap-4 xxl:gap-6 overflow-hidden">
              <div className="relative rounded-full shrink-0 after:absolute after:h-[95%] after:w-px after:bg-neutral-80 after:top-10 after:xl:top-14 after:left-1/2 flex items-start">
                <img className="shrink-0 rounded-full w-full size-7 md:size-10 xl:size-12" src="/images/users/user-s-2.png" alt="" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2 md:mb-4">
                  <h5>Jerome Bell</h5>
                  <p className="text-neutral-500 dark:text-neutral-100 text-xs">20 hours ago</p>
                </div>
                <p className="text-xs lg:text-base mb-4">Are you looking for comments on a blog post, social media post, photo, product, or something else?</p>
                <div className="flex items-center gap-4 mb-4 md:mb-6 xl:mb-8">
                  <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base">
                    <button>
                      <i className="las la-thumbs-up text-sm xl:text-xl"></i>
                    </button>
                    420
                  </div>
                  <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base text-primary-300">
                    <button>
                      <i className="las la-comment text-sm md:text-base xl:text-xl"></i>
                    </button>
                    Reply
                  </div>
                  <button className="text-xs font-medium lg:text-sm xl:text-base">Report</button>
                </div>
                <div className="flex gap-2 md:gap-4 xxl:gap-6">
                  <div className="relative shrink-0 rounded-full after:absolute after:h-[90%] after:w-px after:bg-neutral-80 after:top-10 after:xl:top-12 after:left-1/2 flex items-start">
                    <img className="shrink-0 rounded-full w-full size-5 md:size-7 xl:size-9" src="/images/users/user-s-3.png" alt="" />
                  </div>
                  <div>
                    <div className="flex items-center flex-wrap gap-3 mb-4">
                      <h5>Liam Johnson</h5>
                      <p className="text-neutral-500 text-xs md:text-sm dark:text-neutral-100">20 hours ago</p>
                    </div>
                    <p className="text-xs lg:text-base mb-4">Are you looking for comments on a blog post, social media post, photo, product, or something else?</p>
                    <div className="flex items-center gap-4 mb-4 md:mb-6 xl:mb-8">
                      <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base">
                        <button>
                          <i className="las la-thumbs-up text-sm md:text-base xl:text-xl"></i>
                        </button>
                        320
                      </div>
                      <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base text-primary-300">
                        <button>
                          <i className="las la-comment text-sm md:text-base xl:text-xl"></i>
                        </button>
                        Reply
                      </div>
                      <button className="text-xs font-medium lg:text-sm xl:text-base">Report</button>
                    </div>
                    {/* <!-- level three comment --> */}
                    <div className="flex gap-2 md:gap-4 xxl:gap-6">
                      <div className="relative rounded-full shrink-0 after:absolute after:h-[90%] after:w-px after:bg-neutral-80 after:top-10 after:xl:top-12 after:left-1/2 flex items-start">
                        <img className="shrink-0 rounded-full w-full size-5 md:size-7 xl:size-9" src="/images/users/user-s-4.png" alt="" />
                      </div>
                      <div>
                        <div className="flex items-center flex-wrap gap-3 mb-4">
                          <h5>Olivia Smith</h5>
                          <p className="text-neutral-500 text-xs md:text-sm dark:text-neutral-100">20 hours ago</p>
                        </div>
                        <p className="text-xs lg:text-base mb-4">Are you looking for comments on a blog post, social media post, photo, product, or something else?</p>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base">
                            <button>
                              <i className="las la-thumbs-up text-sm md:text-base xl:text-xl"></i>
                            </button>
                            221
                          </div>
                          <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base text-primary-300">
                            <button>
                              <i className="las la-comment text-sm md:text-base xl:text-xl"></i>
                            </button>
                            Reply
                          </div>
                          <button className="text-xs font-medium lg:text-sm xl:text-base">Report</button>
                        </div>
                        {/* <!-- comment input --> */}
                        <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
                          <input type="text" className="px-2 text-xs sm:text-sm lg:px-4 sm:py-1 lg:py-2 w-full bg-transparent" placeholder="Enter Your Comment..." />
                          <button className="size-8 lg:size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                            <i className="las la-arrow-right text-lg xl:text-2xl"></i>
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bb-dashed-n30 xxl:mb-10 xxl:pb-10"></div>
            <div className="flex gap-2 md:gap-4 xxl:gap-6 overflow-hidden">
              <div className="relative rounded-full shrink-0 after:absolute after:h-[95%] after:w-px after:bg-neutral-80 after:top-10 after:xl:top-14 after:left-1/2 flex items-start">
                <img className="shrink-0 rounded-full w-full size-7 md:size-10 xl:size-12" src="/images/users/user-s-2.png" alt="" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2 md:mb-4">
                  <h5>Jerome Bell</h5>
                  <p className="text-neutral-500 dark:text-neutral-100 text-xs">20 hours ago</p>
                </div>
                <p className="text-xs lg:text-base mb-4">Are you looking for comments on a blog post, social media post, photo, product, or something else?</p>
                <div className="flex items-center gap-4 mb-4 md:mb-6 xl:mb-8">
                  <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base">
                    <button>
                      <i className="las la-thumbs-up text-sm xl:text-xl"></i>
                    </button>
                    420
                  </div>
                  <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base text-primary-300">
                    <button>
                      <i className="las la-comment text-sm md:text-base xl:text-xl"></i>
                    </button>
                    Reply
                  </div>
                  <button className="text-xs font-medium lg:text-sm xl:text-base">Report</button>
                </div>
                <div className="flex gap-2 md:gap-4 xxl:gap-6">
                  <div className="relative shrink-0 rounded-full after:absolute after:h-[90%] after:w-px after:bg-neutral-80 after:top-10 after:xl:top-12 after:left-1/2 flex items-start">
                    <img className="shrink-0 rounded-full w-full size-5 md:size-7 xl:size-9" src="/images/users/user-s-3.png" alt="" />
                  </div>
                  <div>
                    <div className="flex items-center flex-wrap gap-3 mb-4">
                      <h5>Liam Johnson</h5>
                      <p className="text-neutral-500 text-xs md:text-sm dark:text-neutral-100">20 hours ago</p>
                    </div>
                    <p className="text-xs lg:text-base mb-4">Are you looking for comments on a blog post, social media post, photo, product, or something else?</p>
                    <div className="flex items-center gap-4 mb-4 md:mb-6 xl:mb-8">
                      <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base">
                        <button>
                          <i className="las la-thumbs-up text-sm md:text-base xl:text-xl"></i>
                        </button>
                        320
                      </div>
                      <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base text-primary-300">
                        <button>
                          <i className="las la-comment text-sm md:text-base xl:text-xl"></i>
                        </button>
                        Reply
                      </div>
                      <button className="text-xs font-medium lg:text-sm xl:text-base">Report</button>
                    </div>
                    {/* <!-- level three comment --> */}
                    <div className="flex gap-2 md:gap-4 xxl:gap-6">
                      <div className="relative rounded-full shrink-0 after:absolute after:h-[90%] after:w-px after:bg-neutral-80 after:top-10 after:xl:top-12 after:left-1/2 flex items-start">
                        <img className="shrink-0 rounded-full w-full size-5 md:size-7 xl:size-9" src="/images/users/user-s-4.png" alt="" />
                      </div>
                      <div>
                        <div className="flex items-center flex-wrap gap-3 mb-4">
                          <h5>Olivia Smith</h5>
                          <p className="text-neutral-500 text-xs md:text-sm dark:text-neutral-100">20 hours ago</p>
                        </div>
                        <p className="text-xs lg:text-base mb-4">Are you looking for comments on a blog post, social media post, photo, product, or something else?</p>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base">
                            <button>
                              <i className="las la-thumbs-up text-sm md:text-base xl:text-xl"></i>
                            </button>
                            221
                          </div>
                          <div className="flex items-center gap-2 text-xs lg:text-sm xl:text-base text-primary-300">
                            <button>
                              <i className="las la-comment text-sm md:text-base xl:text-xl"></i>
                            </button>
                            Reply
                          </div>
                          <button className="text-xs font-medium lg:text-sm xl:text-base">Report</button>
                        </div>
                        {/* <!-- comment input --> */}
                        <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
                          <input type="text" className="px-2 text-xs sm:text-sm lg:px-4 sm:py-1 lg:py-2 w-full bg-transparent" placeholder="Enter Your Comment..." />
                          <button className="size-8 lg:size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                            <i className="las la-arrow-right text-lg xl:text-2xl"></i>
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bb-dashed-n30 xxl:mb-10 xxl:pb-10"></div>
            <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogDetails
