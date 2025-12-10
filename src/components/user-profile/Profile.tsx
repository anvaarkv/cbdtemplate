import VerticalOptions from '../shared/VerticalOptions'
import NewPost from './NewPost'
import Story from './Story'

const Profile = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6 col-span-12">
      <div className="col-span-12 xxl:col-span-8 flex flex-col gap-4 xxl:gap-6">
        <Story />

        <NewPost />

        <div className="white-box !p-2 md:!p-4 xl:!p-8">
          <div className="flex justify-between items-center mb-4 xl:mb-6">
            <div className="flex gap-4 items-center">
              <img src="/images/users/user-s-5.png" className="rounded-full shrink-0" alt="" />
              <div>
                <h5 className="mb-1">Courtney Henry</h5>
                <p className="s-text flex items-center gap-2">
                  <span>36 Minutes</span> <i className="las la-globe text-lg"></i>
                </p>
              </div>
            </div>
            <button className="size-10 rounded-full hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 f-center">
              <VerticalOptions />
            </button>
          </div>
          <p className="mb-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in
            the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-4 sm:col-span-2">
              <img src="/images/story/story-big-1.png" className="rounded-2xl w-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-2">
              <img src="/images/story/story-big-2.png" className="rounded-2xl w-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-2 md:col-span-1">
              <img src="/images/story/story-7.png" className="rounded-2xl w-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-2 md:col-span-1">
              <img src="/images/story/story-2.png" className="rounded-2xl w-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-2 md:col-span-1">
              <img src="/images/story/story-6.png" className="rounded-2xl w-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-2 md:col-span-1">
              <img src="/images/story/story-5.png" className="rounded-2xl w-full" alt="" />
            </div>
          </div>
          <div className="mt-4 xl:mt-6 flex gap-3 flex-wrap justify-between items-center">
            <div className="flex gap-2 sm:gap-4 xl:gap-8">
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-thumbs-up text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">24k</span>
              </div>
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-comment text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">245</span>
              </div>
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-share-alt-square text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">200</span>
              </div>
            </div>
            <p className="m-text font-medium">100k+ Share</p>
          </div>

          {/* <!-- comments --> */}
          <div className="mt-7 xl:mt-10">
            <h4 className="mb-6">
              Comments <span className="font-normal">(16)</span>
            </h4>
            <div className="form-input-filled mb-6">
              <textarea id="multiline6" rows={4} placeholder="Textfield"></textarea>
              <label htmlFor="multiline6" className="textarea">
                Write some of your comments
              </label>
            </div>
            <div className="flex flex-wrap gap-3 items-center justify-between bb-dashed-n30 xxl:mb-10 xxl:pb-10">
              <div className="flex items-center divide-x rtl:divide-x-reverse divide-neutral-30 dark:divide-neutral-500">
                <button>
                  <i className="las la-smile text-xl ltr:pr-2 rtl:pl-2"></i>
                </button>
                <button>
                  <i className="las la-image text-xl px-2"></i>
                </button>
                <button>
                  <i className="las la-file text-xl px-2"></i>
                </button>
                <button>
                  <i className="lab la-google-drive text-xl ltr:pl-2 rtl:pr-2"></i>
                </button>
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
            <div className="border-t border-dashed border-neutral-30 dark:border-neutral-500 pt-7 xl:pt-10 mt-6 xl:mt-10">
              <a href="#" className="btn-primary-outlined">
                See All Comments
              </a>
            </div>
          </div>
        </div>

        <div className="white-box">
          <div className="flex justify-between items-center mb-4 xl:mb-6">
            <div className="flex gap-4 items-center">
              <img src="/images/users/user-s-4.png" className="rounded-full shrink-0" alt="" />
              <div>
                <h5 className="mb-1">Eva Milar</h5>
                <p className="s-text flex items-center gap-2">
                  <span>50 Minutes</span> <i className="las la-globe text-lg"></i>
                </p>
              </div>
            </div>
            <button className="size-10 rounded-full hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 f-center">
              <VerticalOptions />
            </button>
          </div>
          <p className="mb-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in
            the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <div className="grid grid-cols-4 gap-4 md:h-[280px]">
            <div className="col-span-4 sm:col-span-1">
              <img src="/images/story/story-6.png" className="rounded-2xl w-full h-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-1">
              <img src="/images/story/story-5.png" className="rounded-2xl w-full h-full" alt="" />
            </div>
            <div className="col-span-4 sm:col-span-2 overflow-hidden rounded-2xl">
              <img src="/images/story/story-big-2.png" className="rounded-2xl w-full h-full object-cover" alt="" />
            </div>
          </div>
          <div className="mt-4 xl:mt-6 flex gap-3 flex-wrap justify-between items-center">
            <div className="flex gap-4 xl:gap-8">
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-thumbs-up text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">24k</span>
              </div>
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-comment text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">245</span>
              </div>
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-share-alt-square text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">200</span>
              </div>
            </div>
            <p className="m-text font-medium">100k+ Share</p>
          </div>
        </div>
        <div className="white-box">
          <div className="flex justify-between items-center mb-4 xl:mb-6">
            <div className="flex gap-4 items-center">
              <img src="/images/users/user-s-2.png" className="rounded-full shrink-0" alt="" />
              <div>
                <h5 className="mb-1">Wade Warren</h5>
                <p className="s-text flex items-center gap-2">
                  <span>55 Minutes</span> <i className="las la-globe text-lg"></i>
                </p>
              </div>
            </div>
            <button className="size-10 rounded-full hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 f-center">
              <VerticalOptions />
            </button>
          </div>
          <p className="mb-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in
            the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <div className="col-span-2">
            <img src="/images/story/story-big-3.png" className="rounded-2xl w-full" alt="" />
          </div>

          <div className="mt-4 xl:mt-6 flex justify-between items-center">
            <div className="flex gap-4 xl:gap-8">
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-thumbs-up text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">24k</span>
              </div>
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-comment text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">245</span>
              </div>
              <div className="flex items-center gap-2">
                <button>
                  <i className="las la-share-alt-square text-2xl text-primary-300"></i>
                </button>{' '}
                <span className="m-text">200</span>
              </div>
            </div>
            <p className="m-text font-medium">100k+ Share</p>
          </div>

          {/* <!-- comments --> */}
          <div className="mt-7 xl:mt-10">
            <h4 className="mb-6">
              Comments <span className="font-normal">(16)</span>
            </h4>
            <div className="form-input-filled mb-6">
              <textarea id="multiline" rows={4} placeholder="Textfield"></textarea>
              <label htmlFor="multiline" className="textarea">
                Write some of your comments
              </label>
            </div>
            <div className="flex items-center gap-3 flex-wrap justify-between bb-dashed-n30 xxl:mb-10 xxl:pb-10">
              <div className="flex items-center divide-x rtl:divide-x-reverse divide-neutral-30 dark:divide-neutral-500">
                <button>
                  <i className="las la-smile text-xl ltr:pr-2 rtl:pl-2"></i>
                </button>
                <button>
                  <i className="las la-image text-xl px-2"></i>
                </button>
                <button>
                  <i className="las la-file text-xl px-2"></i>
                </button>
                <button>
                  <i className="lab la-google-drive text-xl ltr:pl-2 rtl:pr-2"></i>
                </button>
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

            <div className="border-t border-dashed border-neutral-30 dark:border-neutral-500 pt-7 xl:pt-10 mt-6 xl:mt-10">
              <a href="#" className="btn-primary-outlined">
                See All Comments
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xxl:col-span-4 flex flex-col gap-4 xxl:gap-6">
        {/* <!-- biodata --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Biodata</h4>
          <div className="grid grid-cols-2 gap-5 xxl:gap-7 mb-6 xl:mb-8">
            <div className="col-span-1 flex items-center gap-4 xxl:gap-6">
              <span className="size-14 flex justify-center bg-primary-300/10 items-center rounded-lg border border-primary-300 text-primary-300">
                <i className="las la-users text-4xl"></i>
              </span>
              <div>
                <h4 className="text-primary-300 mb-1">239k</h4>
                <p className="s-text">Followers</p>
              </div>
            </div>
            <div className="col-span-1 flex items-center gap-4 xxl:gap-6">
              <span className="size-14 flex justify-center bg-secondary-300/10 items-center rounded-lg border border-secondary-300 text-secondary-300">
                <i className="las la-user-friends text-4xl"></i>
              </span>
              <div>
                <h4 className="text-secondary-300 mb-1">500k</h4>
                <p className="s-text">Following</p>
              </div>
            </div>
            <div className="col-span-1 flex items-center gap-4 xxl:gap-6">
              <span className="size-14 flex justify-center bg-warning-300/10 items-center rounded-lg border border-warning-300 text-warning-300">
                <i className="las la-thumbs-up text-4xl"></i>
              </span>
              <div>
                <h4 className="text-warning-300 mb-1">999k</h4>
                <p className="s-text">Likes</p>
              </div>
            </div>
            <div className="col-span-1 flex items-center gap-4 xxl:gap-6">
              <span className="size-14 flex justify-center bg-error-300/10 items-center rounded-lg border border-error-300 text-error-300">
                <i className="las la-file-invoice text-4xl"></i>
              </span>
              <div>
                <h4 className="text-error-300 mb-1">450</h4>
                <p className="s-text">Post</p>
              </div>
            </div>
          </div>
          <p className="s-text mb-6 xl:mb-8">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="size-10 shrink-0 flex justify-center bg-success-300/10 items-center rounded-lg border border-success-300 text-success-300">
                <i className="las la-phone-volume text-2xl"></i>
              </span>
              <p className="s-text">(702) 555-0122, (217) 555-0113</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="size-10 shrink-0 flex justify-center bg-secondary-300/10 items-center rounded-lg border border-secondary-300 text-secondary-300">
                <i className="las la-envelope-open-text text-2xl"></i>
              </span>
              <p className="s-text">tim.jennings@example.com</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="size-10 shrink-0 flex justify-center bg-warning-300/10 items-center rounded-lg border border-warning-300 text-warning-300">
                <i className="las la-map-marker-alt text-2xl"></i>
              </span>
              <p className="s-text">4140 Parker Rd. Allentown, New Mexico 31134</p>
            </div>
          </div>
        </div>
        {/* <!-- recent message --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Recent Message</h4>
          <div className="flex flex-col gap-5 xxl:gap-8 bb-dashed-n30">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src="/images/avatar/avatar-big-1.png" className="size-10 xl:size-14 rounded-full" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">Devon Lane</p>
                  <p className="s-text">Use lowercase letters for better...</p>
                </div>
              </div>
              <button className="text-xs font-medium lg:text-sm xl:text-base text-primary-300">Reply</button>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src="/images/avatar/avatar-big-2.png" className="size-10 xl:size-14 rounded-full" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">Kristin Watson</p>
                  <p className="s-text">Use lowercase letters for better...</p>
                </div>
              </div>
              <button className="text-xs font-medium lg:text-sm xl:text-base text-primary-300">Reply</button>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src="/images/avatar/avatar-big-1.png" className="size-10 xl:size-14 rounded-full" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">Estehr Howard</p>
                  <p className="s-text">Use lowercase letters for better...</p>
                </div>
              </div>
              <button className="text-xs font-medium lg:text-sm xl:text-base text-primary-300">Reply</button>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src="/images/avatar/avatar-big-1.png" className="size-10 xl:size-14 rounded-full" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">Robert Fox</p>
                  <p className="s-text">Use lowercase letters for better...</p>
                </div>
              </div>
              <button className="text-xs font-medium lg:text-sm xl:text-base text-primary-300">Reply</button>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src="/images/avatar/avatar-big-1.png" className="size-10 xl:size-14 rounded-full" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">Darral Steward</p>
                  <p className="s-text">Use lowercase letters for better...</p>
                </div>
              </div>
              <button className="text-xs font-medium lg:text-sm xl:text-base text-primary-300">Reply</button>
            </div>
          </div>
          <a href="#" className="text-primary-300 flex items-center gap-2 h6">
            View All <i className="las la-arrow-right text-xl"></i>
          </a>
        </div>
        {/* <!-- social links --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Social Links</h4>
          <ul className="flex gap-4">
            <li>
              <a className="size-8 lg:size-10 xxl:size-12 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                <i className="lab la-facebook-f"></i>
              </a>
            </li>
            <li>
              <a className="size-8 lg:size-10 xxl:size-12 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                <i className="lab la-twitter"></i>
              </a>
            </li>
            <li>
              <a className="size-8 lg:size-10 xxl:size-12 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                <i className="lab la-instagram"></i>
              </a>
            </li>
            <li>
              <a className="size-8 lg:size-10 xxl:size-12 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                <i className="lab la-pinterest"></i>
              </a>
            </li>
            <li>
              <a className="size-8 lg:size-10 xxl:size-12 f-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                <i className="lab la-linkedin-in"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Profile
