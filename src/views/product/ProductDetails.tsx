import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Modal from '@/components/shared/Modal'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { type Swiper as SwiperType } from 'swiper'
import { Navigation, Thumbs } from 'swiper/modules'
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react'

const ProductDetails = () => {
  const colors = ['bg-green-500', 'bg-violet-500', 'bg-yellow-500', 'bg-orange-500', 'bg-red-500']
  const sizes = ['xs', 's', 'm', 'l', 'xl']
  const [currentColor, setCurrentColor] = useState('bg-green-500')
  const [currentSize, setCurrentSize] = useState('s')
  const [quantity, setQuantity] = useState(1)
  const [index, setIndex] = useState(1)
  const [activeTab, setActiveTab] = useState('desc')
  const [reviewModal, setReviewModal] = useState(false)
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null)
  const swiperRef = useRef<SwiperRef | null>(null)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Product Details" items={['Pages', 'Product Details']} />

      <div className="white-box !p-2 md:!p-4 xl:!p-6">
        <div className="flex justify-between gap-4 flex-wrap items-center bb-dashed-n30">
          <h4>Product Details</h4>
          <div className="flex items-center gap-4 xxl:gap-6">
            <CustomSelect
              options={[
                { label: 'Published', value: 'published' },
                { label: 'Draft', value: 'draft' }
              ]}
              defaultValue={{ label: 'Published', value: 'published' }}
            />
            <Link to="/product-details" className="size-12 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
              <i className="las la-external-link-alt text-2xl"></i>
            </Link>
            <Link to="/edit-product" className="size-12 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
              <i className="las la-pen text-2xl"></i>
            </Link>
          </div>
        </div>

        {/* <!-- product details --> */}
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 lg:col-span-6 xxl:col-span-5">
            <div dir="ltr" className="bg-neutral-20 dark:bg-neutral-903 rounded-xl border border-neutral-40 dark:border-neutral-500 p-3 sm:p-4 lg:p-6">
              <Swiper navigation={{ prevEl: '.thumb-prev', nextEl: '.thumb-next' }} ref={swiperRef} modules={[Thumbs, Navigation]} thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }} onSlideChange={(swiper) => setIndex(swiper.activeIndex)} spaceBetween={10} slidesPerView={1} className="swiper productThumbswiper1 relative rounded-xl">
                <SwiperSlide className="rounded-xl f-center">
                  <img className="rounded-xl" src="/images/products/product-big-1.png" alt="Product" />
                </SwiperSlide>
                <SwiperSlide className="rounded-xl f-center">
                  <img className="rounded-xl" width="500" src="/images/products/product-big-2.png" alt="Product" />
                </SwiperSlide>
                <SwiperSlide className="rounded-xl f-center">
                  <img className="rounded-xl" width="500" src="/images/products/product-big-3.png" alt="Product" />
                </SwiperSlide>
                <SwiperSlide className="rounded-xl f-center">
                  <img className="rounded-xl" width="500" src="/images/products/product-big-4.png" alt="Product" />
                </SwiperSlide>
                <div className="absolute right-0 bottom-0 h-12 w-28 p-3 items-center justify-center rounded-lg border bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-500 flex gap-2 z-[4]">
                  <button className="thumb-prev">
                    <i className="las la-angle-left text-lg rot"></i>
                  </button>
                  <div className="thumb-pagination">{index + 1}/4</div>
                  <button className="thumb-next">
                    <i className="las la-angle-right text-lg rot"></i>
                  </button>
                </div>
              </Swiper>
            </div>
            <div className="flex justify-center">
              <Swiper spaceBetween={10} slidesPerView={4} watchSlidesProgress={true} modules={[Thumbs, Navigation]} onSwiper={setThumbsSwiper} className="swiper productThumbswiper2 mt-6">
                <SwiperSlide className="!size-14 md:!size-28 cursor-pointer rounded-lg bg-neutral-20 dark:bg-neutral-903 p-2.5 border border-neutral-30 dark:border-neutral-500">
                  <img className="h-full rounded-lg object-center object-cover" src="/images/products/product-big-1.png" alt="Product thumbnail" />
                </SwiperSlide>
                <SwiperSlide className="!size-14 md:!size-28 cursor-pointer rounded-lg bg-neutral-20 dark:bg-neutral-903 p-2.5 border border-neutral-30 dark:border-neutral-500">
                  <img className="h-full rounded-lg object-center object-cover" src="/images/products/product-big-2.png" alt="Product thumbnail" />
                </SwiperSlide>
                <SwiperSlide className="!size-14 md:!size-28 cursor-pointer rounded-lg bg-neutral-20 dark:bg-neutral-903 p-2.5 border border-neutral-30 dark:border-neutral-500">
                  <img className="h-full rounded-lg object-center object-cover" src="/images/products/product-big-3.png" alt="Product thumbnail" />
                </SwiperSlide>
                <SwiperSlide className="!size-14 md:!size-28 cursor-pointer rounded-lg bg-neutral-20 dark:bg-neutral-903 p-2.5 border border-neutral-30 dark:border-neutral-500">
                  <img className="h-full rounded-lg object-center object-cover" src="/images/products/product-big-4.png" alt="Product thumbnail" />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 xxl:col-span-5 xxl:col-start-7">
            <span className="py-2 px-4 rounded-lg bg-error-300 text-nowrap text-neutral-0 font-semibold">Sale</span>
            <h6 className="text-secondary-300 uppercase my-4 lg:my-6">in stock</h6>
            <h3 className="mb-4 xl:mb-6">Dressy Boots classic look.</h3>
            <div className="flex items-center gap-4 mb-4 xl:mb-6">
              <div className="flex gap-0.5">
                <i className="las la-star text-xl text-warning-300"></i>
                <i className="las la-star text-xl text-warning-300"></i>
                <i className="las la-star text-xl text-warning-300"></i>
                <i className="las la-star text-xl text-warning-300"></i>
                <i className="las la-star-half-alt text-xl text-warning-300"></i>
              </div>
              <span className="m-text">(3.36k reviews)</span>
            </div>
            <h3 className="text-primary-300 mb-4 lg:mb-6">$95.25</h3>
            <p className="mb-6 pb-6 border-b border-dashed border-neutral-30 dark:border-neutral-500">Covering the ankle or higher, boots can be dressy, rugged, or designed for specific activities like hiking or riding.</p>
            <div className="flex flex-col gap-5 xl:gap-8 mb-6 pb-6 xl:pb-8 xl:mb-8 border-b border-neutral-30 border-dashed dark:border-neutral-500">
              <div>
                <p className="l-text font-medium mb-4">Color</p>
                <div className="flex gap-3">
                  {colors.map((color, index) => (
                    <button key={index} className={`f-center size-7 border rounded-full ${currentColor == color ? 'border-primary-300' : 'border-neutral-30 dark:border-neutral-500'}`} onClick={() => setCurrentColor(color)}>
                      <span className={`size-4 rounded-full f-center ${color}`}></span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="l-text font-medium mb-4">Size</p>
                <div className="flex gap-3">
                  {sizes.map((size, index) => (
                    <button key={index} className={`f-center size-11 border rounded-full ${currentSize == size ? 'border-primary-300' : 'border-neutral-30 dark:border-neutral-500'}`} onClick={() => setCurrentSize(size)}>
                      <span className="l-text rounded-full f-center uppercase">{size}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="l-text font-medium mb-4">Quantity</p>
                <div className="p-1 border border-neutral-30 dark:border-neutral-500 bg-neutral-20 dark:bg-neutral-903 rounded-full inline-flex items-center gap-3">
                  <button className="size-9 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300 f-center bg-neutral-0 dark:bg-neutral-904" onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}>
                    <i className="las la-minus text-xl"></i>
                  </button>
                  <span className="l-text font-medium">{quantity}</span>
                  <button className="size-9 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300 f-center bg-neutral-0 dark:bg-neutral-904" onClick={() => setQuantity((prev) => prev + 1)}>
                    <i className="las la-plus text-xl"></i>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mb-5 max-sm:flex-wrap lg:mb-8">
              <a href="#" className="btn-primary w-full">
                {' '}
                <i className="las la-shopping-cart text-xl"></i> Add to cart{' '}
              </a>
              <a href="#" className="btn-primary-outlined w-full">
                {' '}
                <i className="las la-tag text-xl"></i> Buy Now{' '}
              </a>
            </div>
            <div className="flex justify-center gap-4 flex-wrap xxl:gap-6">
              <button className="flex items-center gap-3 m-text">
                <i className="las la-exchange-alt text-xl"></i>
                Compare
              </button>
              <button className="flex items-center gap-3 m-text">
                <i className="lar la-heart text-xl"></i>
                Favorite
              </button>
              <button className="flex items-center gap-3 m-text">
                <i className="las la-share-alt-square text-xl"></i>
                Share
              </button>
            </div>
          </div>
        </div>

        {/* <!-- description and reviews --> */}
        <div>
          <div className="col-span-12 flex flex-wap gap-4 max-w-max rounded-xl sm:rounded-full border border-neutral-30 p-3 dark:border-neutral-500 mb-7 xl:mb-10">
            {['desc', 'reviews'].map((tab, index) => (
              <button key={index} onClick={() => setActiveTab(tab)} className={`rounded-full px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === tab ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}>
                {tab === 'desc' ? 'Description' : `Reviews (7)`}
              </button>
            ))}
          </div>
          {activeTab === 'desc' ? (
            <div>
              <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8">
                <h5 className="mb-4 lg:mb-6">Specifications</h5>
                <ul className="flex flex-col gap-4 xxl:gap-6 border-b border-dashed border-neutral-30 dark:border-neutral-500 mb-6 lg:mb-8 pb-6 lg:pb-8">
                  <li>
                    <span className="m-text font-medium">Category</span> <span className="m-text">Shoes</span>
                  </li>
                  <li>
                    <span className="m-text font-medium">Manufacturer</span> <span className="m-text">Nike</span>
                  </li>
                  <li>
                    <span className="m-text font-medium">Serial Number</span> <span className="m-text">5654545426</span>
                  </li>
                  <li>
                    <span className="m-text font-medium">Ships Firm</span> <span className="m-text">United States</span>
                  </li>
                </ul>
                <h5 className="mb-4 lg:mb-6">Product Details</h5>
                <ul className="border-b border-dashed border-neutral-30 dark:border-neutral-500 mb-6 lg:mb-8 pb-6 lg:pb-8 marker:text-primary-300 list-disc list-inside flex flex-col gap-3">
                  <li className="m-text">
                    <span className="font-medium">Chealsea boots :</span>Chelsea boots are slip-on boots with elasticated side panels. They are a classic and stylish option that can be dressed up or down.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Combat boots :</span>Combat boots are inspired by military boots, and they often have thick soles and laces.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Ankle boots :</span>Ankle booties are similar to Chelsea boots, but they typically have a higher heel. They are a great option for dressing up an outfit.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Riding boots :</span>Riding boots are tall, close-fitting boots that were originally designed for horseback riding.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Slouch boots :</span>Slouch boots are knee-high boots with a loose-fitting shaft. They are a comfortable and stylish option that can be dressed up or down.
                  </li>
                </ul>
                <h5 className="mb-4 lg:mb-6">Benefits</h5>
                <ul className="border-b border-dashed border-neutral-30 dark:border-neutral-500 mb-6 lg:mb-8 pb-6 lg:pb-8 marker:text-primary-300 list-disc list-inside flex flex-col gap-3">
                  <li className="m-text">
                    <span className="font-medium">Thigh-high boots :</span>Chelsea boots are slip-on boots with elasticated side panels. They are a classic and stylish option that can be dressed up or down.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Thrench boots :</span>Combat boots are inspired by military boots, and they often have thick soles and laces.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Work boots :</span>Ankle booties are similar to Chelsea boots, but they typically have a higher heel. They are a great option for dressing up an outfit.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Hiking boots :</span>Riding boots are tall, close-fitting boots that were originally designed for horseback riding.
                  </li>
                  <li className="m-text">
                    <span className="font-medium">Construction boots :</span>Slouch boots are knee-high boots with a loose-fitting shaft. They are a comfortable and stylish option that can be dressed up or down.
                  </li>
                </ul>
                <h5 className="mb-4 lg:mb-6">Delivery and Returns</h5>
                <ul className="border-b border-dashed border-neutral-30 dark:border-neutral-500 mb-6 lg:mb-8 pb-6 lg:pb-8 marker:text-primary-300 list-disc list-inside flex flex-col gap-3">
                  <p>Your order of $200 or more gets free standard delivery.</p>
                  <li className="m-text">Standard delivered 4-5 Business Days</li>
                  <li className="m-text">Express delivered 2-4 Business Days</li>
                  <p>Orders are processed and delivered Monday-Friday (excluding public holidays)</p>
                </ul>
                <div className="flex flex-col lg:flex-row gap-5 justify-center lg:justify-between items-center">
                  <div className="flex items-center gap-2 md:gap-5">
                    <h6 className="flex items-center gap-2">
                      Follow Us <i className="las la-arrow-right text-xl"></i>
                    </h6>
                    <ul className="flex gap-2 sm:gap-4">
                      <li>
                        <a className="size-8 lg:size-10 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 lg:size-10 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 lg:size-10 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 lg:size-10 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-pinterest"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="flex justify-center flex-col sm:flex-row sm:justify-end items-center gap-5 flex-wrap">
                    <h6 className="flex items-center gap-3">
                      Popular Tag <i className="las la-arrow-right text-xl"></i>
                    </h6>
                    <div className="flex gap-2 md:gap-4">
                      <a href="#" className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 l-text font-medium px-3 md:px-5 py-2">
                        Shoe
                      </a>
                      <a href="#" className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 l-text font-medium px-3 md:px-5 py-2">
                        Trending
                      </a>
                      <a href="#" className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 l-text font-medium px-3 md:px-5 py-2">
                        New
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-8">
                <h5 className="mb-4 lg:mb-6">Average rating</h5>
                <div className="bb-dashed-n30">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <h4>4.5</h4>
                      <div className="flex gap-0.5">
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star-half-alt text-xl text-warning-300"></i>
                      </div>
                      <p>Based on 7 reviews</p>
                    </div>
                  </div>
                  <div>
                    <button className="btn-primary" onClick={() => setReviewModal(true)}>
                      <i className="las la-pen text-lg"></i> Write Your Review
                    </button>
                    <Modal isOpen={reviewModal} onClose={() => setReviewModal(false)} title="Add Review">
                      {/* <Rating initialRating={4.5}  /> */}
                      <div className="flex items-center gap-4 mb-6">
                        <p>Your review about this product:</p>
                      </div>
                      <form className="grid grid-cols-2 gap-4 xxl:gap-6">
                        <div className="col-span-2">
                          <div className="form-input">
                            <input type="text" id="name" placeholder="Name" required />
                            <label htmlFor="name">Name</label>
                          </div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <div className="form-input">
                            <input type="text" id="email" placeholder="Email" required />
                            <label htmlFor="email">Email</label>
                          </div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <div className="form-input">
                            <input type="number" id="phone" placeholder="phone" required />
                            <label htmlFor="phone">Phone</label>
                          </div>
                        </div>
                        <div className="col-span-2">
                          <div className="form-input">
                            <textarea id="review" rows={4} placeholder="review" required></textarea>
                            <label htmlFor="review" className="textarea">
                              Review
                            </label>
                          </div>
                        </div>
                        <div className="col-span-2 flex gap-4 mt-2">
                          <button onClick={() => setReviewModal(false)} type="submit" className="btn-primary">
                            Add Now
                          </button>
                          <button onClick={() => setReviewModal(false)} type="reset" className="btn-primary-outlined">
                            Cancel
                          </button>
                        </div>
                      </form>
                    </Modal>
                  </div>
                </div>
                <div className="flex max-sm:flex-wrap gap-5 max-sm:justify-center justify-between items-center mb-6">
                  <h5>Customers Reviews</h5>
                  <div className="flex items-center gap-3">
                    <span>Sort By : </span>
                    <CustomSelect
                      options={[
                        { label: 'newest', value: 'newest' },
                        { label: 'oldest', value: 'oldest' }
                      ]}
                    />
                  </div>
                </div>
                <div className="flex flex-col divide-y divide-dashed divide-neutral-40 dark:divide-neutral-500 pb-8 border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-8">
                  <div className="pb-6 xl:pb-8 flex max-md:flex-wrap max-md:gap-5 md:divide-x rtl:divide-x-reverse divide-neutral-40 dark:divide-neutral-500 divide-dashed">
                    <div className="flex flex-col min-w-[200px] items-end ltr:pr-7 ltr:xl:pr-10 rtl:pl-7 rtl:lg:pl-10">
                      <img src="/images/users/user-s-1.png" className="rounded-full mb-4" alt="" />
                      <p className="l-text font-medium mb-2">Kathryn Murphy</p>
                      <span className="s-text">19 Feb 2024</span>
                    </div>
                    <div className="ltr:pl-7 ltr:xl:pl-10 rtl:pr-7 rtl:lg:pr-10">
                      <div className="flex gap-0.5 mb-4">
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star-half-alt text-xl text-warning-300"></i>
                      </div>
                      <p className="flex items-center gap-3 m-text text-primary-300 mb-4">
                        <i className="las la-check-circle text-xl"></i> Verified Purchase
                      </p>
                      <p className="mb-6 m-text">The sun slowly set over the horizon, painting the sky in vibrant hues of orange and pink.</p>
                      <div className="flex gap-6">
                        <div className="flex items-center gap-2 text-primary-300">
                          <button>
                            <i className="las la-thumbs-up text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-thumbs-down text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-6 xl:py-8 flex max-md:flex-wrap max-md:gap-5 md:divide-x rtl:divide-x-reverse divide-neutral-40 dark:divide-neutral-500 divide-dashed">
                    <div className="flex flex-col min-w-[200px] items-end ltr:pr-7 ltr:xl:pr-10 rtl:pl-7 rtl:lg:pl-10">
                      <img src="/images/users/user-s-2.png" className="rounded-full mb-4" alt="" />
                      <p className="l-text font-medium mb-2">Ralph Edwards</p>
                      <span className="s-text">19 Feb 2024</span>
                    </div>
                    <div className="ltr:pl-7 ltr:xl:pl-10 rtl:pr-7 rtl:lg:pr-10">
                      <div className="flex gap-0.5 mb-4">
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star-half-alt text-xl text-warning-300"></i>
                      </div>
                      <p className="flex items-center gap-3 m-text text-primary-300 mb-4">
                        <i className="las la-check-circle text-xl"></i> Verified Purchase
                      </p>
                      <div className="flex gap-4 mb-4">
                        <div className="rounded-lg size-24 bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 p-2">
                          <img src="/images/products/product-5.png" alt="" />
                        </div>
                        <div className="rounded-lg size-24 bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 p-2">
                          <img src="/images/products/product-3.png" alt="" />
                        </div>
                      </div>
                      <p className="mb-6 m-text">The sun slowly set over the horizon, painting the sky in vibrant hues of orange and pink.</p>
                      <div className="flex gap-6">
                        <div className="flex items-center gap-2 text-primary-300">
                          <button>
                            <i className="las la-thumbs-up text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-thumbs-down text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-6 xl:py-8 flex max-md:flex-wrap max-md:gap-5 md:divide-x rtl:divide-x-reverse divide-neutral-40 dark:divide-neutral-500 divide-dashed">
                    <div className="flex flex-col min-w-[200px] items-end ltr:pr-7 ltr:xl:pr-10 rtl:pl-7 rtl:lg:pl-10">
                      <img src="/images/users/user-s-3.png" className="rounded-full mb-4" alt="" />
                      <p className="l-text font-medium mb-2">Courtney Henry</p>
                      <span className="s-text">19 Feb 2024</span>
                    </div>
                    <div className="ltr:pl-7 ltr:xl:pl-10 rtl:pr-7 rtl:lg:pr-10">
                      <div className="flex gap-0.5 mb-4">
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star-half-alt text-xl text-warning-300"></i>
                      </div>
                      <p className="flex items-center gap-3 m-text text-primary-300 mb-4">
                        <i className="las la-check-circle text-xl"></i> Verified Purchase
                      </p>
                      <p className="mb-6 m-text">The sun slowly set over the horizon, painting the sky in vibrant hues of orange and pink.</p>
                      <div className="flex gap-6">
                        <div className="flex items-center gap-2 text-primary-300">
                          <button>
                            <i className="las la-thumbs-up text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-thumbs-down text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 xl:pt-8 flex max-md:flex-wrap max-md:gap-5 md:divide-x rtl:divide-x-reverse divide-neutral-40 dark:divide-neutral-500 divide-dashed">
                    <div className="flex flex-col min-w-[200px] items-end ltr:pr-7 ltr:xl:pr-10 rtl:pl-7 rtl:lg:pl-10">
                      <img src="/images/users/user-s-4.png" className="rounded-full mb-4" alt="" />
                      <p className="l-text font-medium mb-2">Annete Black</p>
                      <span className="s-text">19 Feb 2024</span>
                    </div>
                    <div className="ltr:pl-7 ltr:xl:pl-10 rtl:pr-7 rtl:lg:pr-10">
                      <div className="flex gap-0.5 mb-4">
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star text-xl text-warning-300"></i>
                        <i className="las la-star-half-alt text-xl text-warning-300"></i>
                      </div>
                      <p className="flex items-center gap-3 m-text text-primary-300 mb-4">
                        <i className="las la-check-circle text-xl"></i> Verified Purchase
                      </p>
                      <div className="flex gap-4 mb-4">
                        <div className="rounded-lg size-24 bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 p-2">
                          <img src="/images/products/product-5.png" alt="" />
                        </div>
                      </div>
                      <p className="mb-6 m-text">The sun slowly set over the horizon, painting the sky in vibrant hues of orange and pink.</p>
                      <div className="flex gap-6">
                        <div className="flex items-center gap-2 text-primary-300">
                          <button>
                            <i className="las la-thumbs-up text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button>
                            <i className="las la-thumbs-down text-xl"></i>
                          </button>
                          <span>365</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
