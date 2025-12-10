import ReviewChart from '@/components/ReviewChart'
import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const reviews = [
  { id: 1, checked: false, title: 'Nike Air Max 270', category: 'Shoes', createdAtDate: '17 Feb 2024', createdAtTime: '12:23 AM', price: '$25.00', status: 'Published', img: '/images/products/product-sm-1.png', reviewer: 'Edward Frazier', reviewerImg: '/images/users/user-sm-1.png', rating: 4 },
  { id: 2, checked: false, title: 'Adidas Ultraboost', category: 'Shoes', createdAtDate: '18 Feb 2024', createdAtTime: '02:45 PM', price: '$30.00', status: 'Pending', img: '/images/products/product-sm-2.png', reviewer: 'Olivia Johnson', reviewerImg: '/images/users/user-sm-2.png', rating: 5 },
  { id: 3, checked: false, title: 'Puma Suede Classic', category: 'Shoes', createdAtDate: '19 Feb 2024', createdAtTime: '10:12 AM', price: '$20.00', status: 'Published', img: '/images/products/product-sm-3.png', reviewer: 'Michael Thompson', reviewerImg: '/images/users/user-sm-3.png', rating: 3 },
  { id: 4, checked: false, title: 'Reebok Classic Leather', category: 'Shoes', createdAtDate: '20 Feb 2024', createdAtTime: '06:30 PM', price: '$35.00', status: 'Pending', img: '/images/products/product-sm-4.png', reviewer: 'Emily Davis', reviewerImg: '/images/users/user-sm-4.png', rating: 4 },
  { id: 5, checked: false, title: 'Vans Old Skool', category: 'Shoes', createdAtDate: '21 Feb 2024', createdAtTime: '03:15 AM', price: '$28.00', status: 'Published', img: '/images/products/product-sm-5.png', reviewer: 'Jacob Martinez', reviewerImg: '/images/users/user-sm-5.png', rating: 5 },
  { id: 6, checked: false, title: 'Converse Chuck Taylor', category: 'Shoes', createdAtDate: '22 Feb 2024', createdAtTime: '11:45 AM', price: '$22.00', status: 'Pending', img: '/images/products/product-sm-6.png', reviewer: 'Sophia Wilson', reviewerImg: '/images/users/user-sm-6.png', rating: 4 },
  { id: 7, checked: false, title: 'New Balance 574', category: 'Shoes', createdAtDate: '23 Feb 2024', createdAtTime: '07:20 PM', price: '$27.00', status: 'Published', img: '/images/products/product-sm-1.png', reviewer: 'William Anderson', reviewerImg: '/images/users/user-sm-1.png', rating: 3 },
  { id: 8, checked: false, title: 'Asics Gel-Kayano', category: 'Shoes', createdAtDate: '24 Feb 2024', createdAtTime: '04:10 AM', price: '$33.00', status: 'Pending', img: '/images/products/product-sm-2.png', reviewer: 'Ava Thomas', reviewerImg: '/images/users/user-sm-2.png', rating: 4 },
  { id: 9, checked: false, title: 'Skechers Go Walk', category: 'Shoes', createdAtDate: '25 Feb 2024', createdAtTime: '09:35 PM', price: '$19.00', status: 'Published', img: '/images/products/product-sm-3.png', reviewer: 'Daniel Jackson', reviewerImg: '/images/users/user-sm-3.png', rating: 5 },
  { id: 10, checked: false, title: 'Timberland Boots', category: 'Shoes', createdAtDate: '26 Feb 2024', createdAtTime: '01:20 AM', price: '$40.00', status: 'Pending', img: '/images/products/product-sm-4.png', reviewer: 'Emma Garcia', reviewerImg: '/images/users/user-sm-4.png', rating: 4 },
  { id: 11, checked: false, title: 'Clarks Desert Boots', category: 'Shoes', createdAtDate: '27 Feb 2024', createdAtTime: '05:45 PM', price: '$35.00', status: 'Published', img: '/images/products/product-sm-5.png', reviewer: 'Liam Rodriguez', reviewerImg: '/images/users/user-sm-5.png', rating: 3 },
  { id: 12, checked: false, title: 'Birkenstock Sandals', category: 'Shoes', createdAtDate: '28 Feb 2024', createdAtTime: '11:10 AM', price: '$24.00', status: 'Pending', img: '/images/products/product-sm-6.png', reviewer: 'Mia Hernandez', reviewerImg: '/images/users/user-sm-6.png', rating: 4 }
]

const ManageReview = () => {
  const [products, setProducts] = useState(reviews)

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setProducts(products.map((product) => ({ ...product, checked })))
    } else {
      setProducts(products.map((product) => (product.id === parseInt(name) ? { ...product, checked } : product)))
    }
  }

  const isAllChecked = () => {
    return products.every((item) => item.checked === true)
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Manage Review" items={['Pages', 'Manage Review']} />

      <div className="grid grid-cols-2 gap-4 xxl:gap-6">
        <div className="col-span-2 lg:col-span-1 white-box">
          <div className="grid grid-cols-12 max-lg:gap-6 lg:divide-x lg:rtl:divide-x-reverse divide-dashed divide-primary-200 text-center">
            <div className="col-span-12 md:col-span-6 lg:ltr:mr-6 xxl:ltr:mr-10 xxl:rtl:ml-10 lg:rtl:ml-6 flex flex-col gap-2 items-center justify-center bg-warning-300 rounded-xl py-6 text-center">
              <div className="flex items-end">
                <h2 className="text-neutral-700">4.9</h2>
                <p className="l-text !text-neutral-700">/5</p>
              </div>
              <div className="flex gap-1">
                <i className="las la-star text-neutral-700 text-lg"></i>
                <i className="las la-star text-neutral-700 text-lg"></i>
                <i className="las la-star text-neutral-700 text-lg"></i>
                <i className="las la-star text-neutral-700 text-lg"></i>
                <i className="las la-star-half-alt text-neutral-700 text-lg"></i>
              </div>
              <p className="!text-neutral-700">26 Rating</p>
            </div>
            <div className="col-span-12 md:col-span-6 lg:px-6 xxl:px-10 flex flex-col gap-2 items-center">
              <div className="flex gap-4 items-center justify-between w-full">
                <span className="flex items-center gap-1 font-medium m-text">
                  <i className="las la-star text-xl text-warning-300"></i>5
                </span>
                <div className="grow shrink-0 bg-primary-75 rounded-xl h-1">
                  <div className="w-[90%] h-1 bg-primary-300 rounded-xl"></div>
                </div>
                <span className="m-text">90%</span>
              </div>
              <div className="flex gap-4 items-center justify-between w-full">
                <span className="flex items-center gap-1 font-medium m-text">
                  <i className="las la-star text-xl text-warning-300"></i>4
                </span>
                <div className="grow shrink-0 bg-primary-75 rounded-xl h-1">
                  <div className="w-[75%] h-1 bg-primary-300 rounded-xl"></div>
                </div>
                <span className="m-text">75%</span>
              </div>
              <div className="flex gap-4 items-center justify-between w-full">
                <span className="flex items-center gap-1 font-medium m-text">
                  <i className="las la-star text-xl text-warning-300"></i>3
                </span>
                <div className="grow shrink-0 bg-primary-75 rounded-xl h-1">
                  <div className="w-[67%] h-1 bg-primary-300 rounded-xl"></div>
                </div>
                <span className="m-text">67%</span>
              </div>
              <div className="flex gap-4 items-center justify-between w-full">
                <span className="flex items-center gap-1 font-medium m-text">
                  <i className="las la-star text-xl text-warning-300"></i>2
                </span>
                <div className="grow shrink-0 bg-primary-75 rounded-xl h-1">
                  <div className="w-[44%] h-1 bg-primary-300 rounded-xl"></div>
                </div>
                <span className="m-text">44%</span>
              </div>
              <div className="flex gap-4 items-center justify-between w-full">
                <span className="flex items-center gap-1 font-medium m-text">
                  <i className="las la-star text-xl text-warning-300"></i>1
                </span>
                <div className="grow shrink-0 bg-primary-75 rounded-xl h-1">
                  <div className="w-[21%] h-1 bg-primary-300 rounded-xl"></div>
                </div>
                <span className="m-text">21%</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-2 lg:col-span-1 white-box flex flex-wrap justify-between">
          <div className="flex flex-col justify-between">
            <div>
              <h4 className="mb-4">Reviews statistics</h4>
              <div className="flex items-center gap-3">
                <p className="s-text">12 New Reviews</p>
                <span className="block py-1.5 px-3 rounded-lg text-primary-300 bg-primary-50">+84%</span>
              </div>
            </div>
            <div>
              <p className="l-text font-medium mb-2">
                <span className="text-primary-300 l-text">87%</span> Positive Reviews
              </p>
              <span className="s-text">Weekly Report</span>
            </div>
          </div>
          {/* review chart */}
          <ReviewChart />
        </div>
        <div className="col-span-2">
          <div className="white-box">
            <div className="flex flex-wrap gap-4 justify-between items-center bb-dashed-n30">
              <h4>Product List</h4>
              <div className="flex flex-wrap items-center gap-4">
                <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
                  <input type="text" className="px-4 py-1 w-full bg-transparent text-sm" placeholder="Search..." />
                  <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                    <i className="las la-search text-xl"></i>
                  </button>
                </form>
                <div className="flex items-center gap-3">
                  <span>Sort By : </span>
                  <CustomSelect
                    options={[
                      { label: 'Newest', value: 'newest' },
                      { label: 'Oldest', value: 'oldest' }
                    ]}
                    placeholder="Select"
                  />
                </div>
                <button className="btn-primary-soft py-1.5">
                  <i className="las la-download text-xl"></i> Export
                </button>
              </div>
            </div>
            {/* <!-- product list --> */}
            <div className="checkboxes-container overflow-x-auto">
              <table className="w-full whitespace-nowrap">
                <thead className="text-left">
                  <tr className="bg-neutral-20 dark:bg-neutral-903">
                    <th className="px-6 py-4 duration-300">
                      <label htmlFor="checkbox2" className="option">
                        <input type="checkbox" id="checkbox2" name="select-all" checked={isAllChecked()} onChange={handleSelect} />
                        <span className="checkbox primary"></span>
                      </label>
                    </th>
                    <th className="px-6 py-4 duration-300">Product</th>
                    <th className="px-6 py-4 duration-300">Reviewer</th>
                    <th className="px-6 py-4 duration-300">Date</th>
                    <th className="px-6 py-4 duration-300">Review</th>
                    <th className="px-6 py-4 duration-300">Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-neutral-30 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:hover:bg-neutral-903">
                      <td className="px-6 py-3.5">
                        <label className="option">
                          <input type="checkbox" name={product.id.toString()} checked={product.checked} onChange={handleSelect} />
                          <span className="checkbox primary"></span>
                        </label>
                      </td>
                      <td className="px-6 min-w-[250px] py-3.5">
                        <Link to="/product-details" className="flex items-center gap-3">
                          <img width="60" className="rounded" alt="prodcut image" src={product.img} />
                          <div>
                            <p className="m-text mb-1 font-medium">{product.title}</p>
                            <span className="text-xs">{product.category}</span>
                          </div>
                        </Link>
                      </td>
                      <td>
                        <div className="flex items-center gap-3 min-w-[240px]">
                          <img width="32" height="32" src={product.reviewerImg} className="rounded-full" alt="" />
                          <div>
                            <p className="m-text mb-1 font-medium">{product.reviewer}</p>
                            <span className="text-xs">example@gmail.com</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <div>
                          <p className="m-text font-medium mb-1">{product.createdAtDate}</p>
                          <span className="text-xs">{product.createdAtTime}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, index) => (
                            <i key={index} className={`las la-star ${index < product.rating ? 'text-warning-300' : 'text-neutral-300'} text-lg`}></i>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className={`py-2 px-5 rounded-3xl text-xs ${product.status === 'Pending' ? 'bg-warning-300/10 text-warning-300' : 'bg-info-300/10 text-info-300'} border border-neutral-30 dark:border-neutral-500`}>{product.status}</span>
                      </td>
                      <td></td>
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
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageReview
