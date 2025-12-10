import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import PaginationCenter from '@/components/shared/PaginationCenter'
import { cn } from '@/utils/cn'
import { Slider } from '@mui/material'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const products = [
  {
    id: 1,
    name: 'Nike Air Force',
    image: '/images/products/product-1.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 2,
    name: 'Athletic Sneaker',
    image: '/images/products/product-2.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: true
  },
  {
    id: 3,
    name: 'Dressy Boots',
    image: '/images/products/product-3.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 4,
    name: 'Popular Loafers',
    image: '/images/products/product-4.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: true,
    isSale: false
  },
  {
    id: 5,
    name: 'Oxfords leather',
    image: '/images/products/product-5.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 6,
    name: 'Lacing Derbys',
    image: '/images/products/product-6.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 7,
    name: 'Heeled Flats',
    image: '/images/products/product-7.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: true,
    isSale: false
  },
  {
    id: 8,
    name: 'Pumps classic',
    image: '/images/products/product-8.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 9,
    name: 'Heels stilettos',
    image: '/images/products/product-9.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 10,
    name: 'Sandals various',
    image: '/images/products/product-10.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: true,
    isSale: false
  },
  {
    id: 11,
    name: 'Heels Wedges',
    image: '/images/products/product-11.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: false
  },
  {
    id: 12,
    name: 'Mules flat sole',
    image: '/images/products/product-12.png',
    rating: 4.5,
    price: 95.25,
    colors: ['success-300', 'secondary-300', 'warning-300'],
    isNew: false,
    isSale: true
  }
]

const Shop = () => {
  const [filter, setFilter] = useState(false)
  const [rangeValue, setRangeValue] = useState<number[]>([20, 37])

  const handleRangeChange = (event: Event, newValue: number | number[]) => {
    setRangeValue(newValue as number[])
  }
  return (
    <main>
      <BreadCrumb title="Store Grid" items={['Home', 'Pages', 'Shop']} />

      <section className="text-neutral-700 dark:text-neutral-20 pt-6 xxl:pt-8">
        <div>
          <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 mb-7 lg:mb-10">
            <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
              <input type="text" className="px-4 py-1 text-sm w-full bg-transparent" placeholder="Search..." />
              <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 flex items-center justify-center">
                <i className="las la-search text-xl"></i>
              </button>
            </form>
            <div className="flex items-center gap-3 md:gap-6">
              <button onClick={() => setFilter(!filter)} className="flex items-center gap-2 font-semibold">
                <i className="las la-filter text-xl"></i>
                Filter
              </button>
              <div className="flex items-center gap-3">
                <span>Sort By : </span>
                <CustomSelect
                  options={[
                    { label: 'Name', value: 'name' },
                    { label: 'Price', value: 'price' }
                  ]}
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4 lg:gap-6 mb-7 lg:mb-10">
            {products.map((product) => (
              <div key={product.id} className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 rounded-xl border border-neutral-30 dark:border-neutral-500 p-3 bg-neutral-0 dark:bg-neutral-904">
                <div className="p-4 bg-neutral-20 dark:bg-neutral-903 rounded-xl relative h-[253px] border border-neutral-30 dark:border-neutral-500 flex justify-center items-center mb-6">
                  <img src={product.image} alt={product.name} />
                  <button className="shadow-custom-5 size-10 flex items-center justify-center rounded-lg bg-neutral-0 dark:bg-neutral-904 absolute top-4 right-4">
                    <i className="las la-shopping-cart text-2xl"></i>
                  </button>
                  {product.isNew && <span className="py-2 px-4 rounded-lg bg-success-300 text-nowrap absolute text-neutral-0 top-4 font-semibold left-4">New</span>}
                  {product.isSale && <span className="py-2 px-4 rounded-lg bg-error-300 text-nowrap absolute text-neutral-0 top-4 font-semibold left-4">Sale</span>}
                </div>
                <div className="px-3 md:px-5">
                  <div className="mb-4 flex justify-between items-center">
                    <Link to="/product-details" className="h5 hover:underline duration-300">
                      {product.name}
                    </Link>
                    <div className="flex gap-1 items-center">
                      <div className="flex">
                        {product.colors.map((color, index) => (
                          <span key={index} className={`size-4 rounded-full border border-neutral-0 dark:border-neutral-904 bg-${color} -ml-2`}></span>
                        ))}
                      </div>
                      <span className="m-text font-medium">+3</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <i className="las la-star text-warning-300 text-xl"></i>
                      <span>{product.rating}</span>
                    </div>
                    <p className="xl-text font-medium dark:text-primary-300 text-primary-300">${product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <!-- pagination --> */}
          <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />
        </div>

        {/* <!-- filter offcanvas --> */}
        {filter && <div className="inset-0 fixed bg-black bg-opacity-60 duration-300 z-[29]" onClick={() => setFilter(false)}></div>}

        <div className={cn('w-[312px] duration-300 fixed h-full top-0 right-0 z-30 p-4 md:p-6 lg:p-8 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar', filter ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible')}>
          <div className="flex justify-between items-center pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-dashed border-neutral-40 dark:border-neutral-500">
            <h5 className="text-2xl font-semibold">Filters</h5>
            <div className="flex gap-4 items-center shrink-0 text-xl">
              <button>
                <i className="las la-redo-alt"></i>
              </button>
              <button onClick={() => setFilter(false)}>
                <i className="las la-times"></i>
              </button>
            </div>
          </div>
          <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex mb-7 lg:mb-10">
            <input type="text" className="px-4 py-1 text-sm w-full bg-transparent" placeholder="Search..." />
            <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 flex items-center justify-center">
              <i className="las la-search text-xl"></i>
            </button>
          </form>
          {/* <!-- Gender --> */}
          <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
            <p className="l-text font-medium mb-6">Gender</p>
            <ul className="flex flex-col gap-3">
              <li>
                <div className="custom-radio">
                  <input type="radio" id="men" name="gender" />
                  <label className="primary" htmlFor="men">
                    Men
                  </label>
                </div>
              </li>
              <li>
                <div className="custom-radio">
                  <input type="radio" id="women" name="gender" />
                  <label className="primary" htmlFor="women">
                    Women
                  </label>
                </div>
              </li>
              <li>
                <div className="custom-radio">
                  <input type="radio" id="kids" name="gender" />
                  <label className="primary" htmlFor="kids">
                    Kids
                  </label>
                </div>
              </li>
            </ul>
          </div>

          {/* <!-- category --> */}
          <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
            <p className="l-text font-medium mb-6">Category</p>
            <ul className="flex flex-col gap-3">
              <li>
                <label htmlFor="all" className="option">
                  <input type="checkbox" id="all" aria-checked="true" defaultChecked />
                  <span className="checkbox primary"></span>
                  All
                </label>
              </li>
              <li>
                <label htmlFor="shoe" className="option">
                  <input type="checkbox" id="shoe" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Shoes
                </label>
              </li>
              <li>
                <label htmlFor="apparel" className="option">
                  <input type="checkbox" id="apparel" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Apparel
                </label>
              </li>
              <li>
                <label htmlFor="accessories" className="option">
                  <input type="checkbox" id="accessories" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  Accessories
                </label>
              </li>
            </ul>
          </div>

          {/* <!-- pricing scale --> */}
          <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
            <p className="l-text font-medium mb-6">Pricing Scale</p>
            <Slider getAriaLabel={() => 'Temperature range'} value={rangeValue} onChange={handleRangeChange} valueLabelDisplay="auto" />
            <div className="rounded-lg bg-neutral-0 mt-3 dark:bg-neutral-904 flex justify-center">
              <p className="m-text">
                <span className="font-medium">$ {rangeValue[0]}</span>
              </p>
              <span>-</span>
              <p className="m-text">
                <span className="font-medium">$ {rangeValue[1]}</span>
              </p>
            </div>
          </div>

          {/* <!-- color --> */}
          <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
            <p className="l-text font-medium mb-6">Color</p>
            <div className="flex gap-3 flex-wrap">
              <button className="size-6 rounded-full bg-neutral-900"></button>
              <button className="size-6 rounded-full bg-primary-300"></button>
              <button className="size-6 rounded-full bg-secondary-300"></button>
              <button className="size-6 rounded-full bg-info-300"></button>
              <button className="size-6 rounded-full bg-success-300"></button>
              <button className="size-6 rounded-full bg-warning-300"></button>
              <button className="size-6 rounded-full bg-error-300"></button>
              <button className="size-6 rounded-full bg-blue-700"></button>
              <button className="size-6 rounded-full bg-success-200"></button>
              <button className="size-6 rounded-full bg-error-200"></button>
            </div>
          </div>

          {/* <!-- star category --> */}
          <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
            <p className="l-text font-medium mb-6">Star Category</p>
            <ul className="flex flex-col gap-3">
              <li>
                <label htmlFor="fivestar" className="option">
                  <input type="checkbox" id="fivestar" aria-checked="true" defaultChecked />
                  <span className="checkbox primary"></span>
                  <i className="las la-star text-xl text-warning-300"></i> 5 Star
                </label>
              </li>
              <li>
                <label htmlFor="fourstar" className="option">
                  <input type="checkbox" id="fourstar" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  <i className="las la-star text-xl text-warning-300"></i> 4 Star
                </label>
              </li>
              <li>
                <label htmlFor="threestar" className="option">
                  <input type="checkbox" id="threestar" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  <i className="las la-star text-xl text-warning-300"></i> 3 Star
                </label>
              </li>
              <li>
                <label htmlFor="twostar" className="option">
                  <input type="checkbox" id="twostar" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  <i className="las la-star text-xl text-warning-300"></i> 2 Star
                </label>
              </li>
              <li>
                <label htmlFor="onestar" className="option">
                  <input type="checkbox" id="onestar" aria-checked="true" />
                  <span className="checkbox primary"></span>
                  <i className="las la-star text-xl text-warning-300"></i> 1 Star
                </label>
              </li>
            </ul>
          </div>

          {/* <!-- reset button --> */}
          <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
            <button className="w-full btn-primary">
              <i className="las la-redo-alt"></i> Reset
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Shop
