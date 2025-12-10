import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import VerticalOptions from '@/components/shared/VerticalOptions'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

interface Product {
  id: number
  checked: boolean
  title: string
  category: string
  createdAtDate: string
  createdAtTime: string
  stock: number
  price: string
  status: 'Published' | 'Draft'
  img: string
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, checked: false, title: 'Nike Air Max 270', category: 'Shoes', createdAtDate: '17 Feb 2024', createdAtTime: '12:23 AM', stock: 254, price: '$25.00', status: 'Published', img: '/images/products/product-sm-1.png' },
    { id: 2, checked: false, title: 'Adidas Ultraboost', category: 'Shoes', createdAtDate: '18 Feb 2024', createdAtTime: '02:45 PM', stock: 189, price: '$30.00', status: 'Draft', img: '/images/products/product-sm-2.png' },
    { id: 3, checked: false, title: 'Puma Suede Classic', category: 'Shoes', createdAtDate: '19 Feb 2024', createdAtTime: '10:12 AM', stock: 312, price: '$20.00', status: 'Published', img: '/images/products/product-sm-3.png' },
    { id: 4, checked: false, title: 'Reebok Classic Leather', category: 'Shoes', createdAtDate: '20 Feb 2024', createdAtTime: '06:30 PM', stock: 147, price: '$35.00', status: 'Draft', img: '/images/products/product-sm-4.png' },
    { id: 5, checked: false, title: 'Vans Old Skool', category: 'Shoes', createdAtDate: '21 Feb 2024', createdAtTime: '03:15 AM', stock: 289, price: '$28.00', status: 'Published', img: '/images/products/product-sm-5.png' },
    { id: 6, checked: false, title: 'Converse Chuck Taylor', category: 'Shoes', createdAtDate: '22 Feb 2024', createdAtTime: '11:45 AM', stock: 205, price: '$22.00', status: 'Draft', img: '/images/products/product-sm-6.png' },
    { id: 7, checked: false, title: 'New Balance 574', category: 'Shoes', createdAtDate: '23 Feb 2024', createdAtTime: '07:20 PM', stock: 178, price: '$27.00', status: 'Published', img: '/images/products/product-sm-1.png' },
    { id: 8, checked: false, title: 'Asics Gel-Kayano', category: 'Shoes', createdAtDate: '24 Feb 2024', createdAtTime: '04:10 AM', stock: 265, price: '$33.00', status: 'Draft', img: '/images/products/product-sm-2.png' },
    { id: 9, checked: false, title: 'Skechers Go Walk', category: 'Shoes', createdAtDate: '25 Feb 2024', createdAtTime: '09:35 PM', stock: 149, price: '$19.00', status: 'Published', img: '/images/products/product-sm-3.png' },
    { id: 10, checked: false, title: 'Timberland Boots', category: 'Shoes', createdAtDate: '26 Feb 2024', createdAtTime: '01:20 AM', stock: 327, price: '$40.00', status: 'Draft', img: '/images/products/product-sm-4.png' },
    { id: 11, checked: false, title: 'Clarks Desert Boots', category: 'Shoes', createdAtDate: '27 Feb 2024', createdAtTime: '05:45 PM', stock: 209, price: '$35.00', status: 'Published', img: '/images/products/product-sm-5.png' },
    { id: 12, checked: false, title: 'Birkenstock Sandals', category: 'Shoes', createdAtDate: '28 Feb 2024', createdAtTime: '11:10 AM', stock: 185, price: '$24.00', status: 'Draft', img: '/images/products/product-sm-6.png' },
    { id: 13, checked: false, title: 'Crocs Classic Clog', category: 'Shoes', createdAtDate: '01 Mar 2024', createdAtTime: '08:30 PM', stock: 276, price: '$18.00', status: 'Published', img: '/images/products/product-sm-1.png' },
    { id: 14, checked: false, title: 'Saucony Ride ISO', category: 'Shoes', createdAtDate: '02 Mar 2024', createdAtTime: '03:45 AM', stock: 159, price: '$29.00', status: 'Draft', img: '/images/products/product-sm-2.png' },
    { id: 15, checked: false, title: 'Under Armour Curry', category: 'Shoes', createdAtDate: '03 Mar 2024', createdAtTime: '07:20 PM', stock: 294, price: '$32.00', status: 'Published', img: '/images/products/product-sm-3.png' }
  ])

  const [searchTerm, setSearchTerm] = useState<string>('')

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setProducts(products.map((product) => ({ ...product, checked })))
    } else {
      setProducts(products.map((product) => (product.id === parseInt(name) ? { ...product, checked } : product)))
    }
  }

  const isAllChecked = (): boolean => {
    return products.every((item) => item.checked === true)
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Product List" items={['Pages', 'Product List']} />

      <div className="white-box">
        <div className="flex flex-wrap gap-4 justify-between items-center bb-dashed-n30">
          <h4>Product List</h4>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/create-product" className="btn-primary-outlined py-2">
              {' '}
              <i className="las la-plus-circle text-sm"></i> New Product
            </Link>
            <div className="flex items-center gap-3">
              <span>Sort By : </span>
              <CustomSelect
                options={[
                  { label: 'Name', value: 'name' },
                  { label: 'Price', value: 'price' },
                  { label: 'Stock', value: 'stock' },
                  { label: 'Status', value: 'status' }
                ]}
                defaultValue={{ label: 'Name', value: 'name' }}
              />
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center gap-4 flex-wrap mb-4 xl:mb-6">
          <div className="flex gap-4 xxl:gap-6 flex-wrap">
            <CustomSelect
              options={[
                { label: 'In Stock', value: 'in-stock' },
                { label: 'Out of Stock', value: 'out-of-stock' },
                { label: 'Low Stock', value: 'low-stock' }
              ]}
            />
            <CustomSelect
              options={[
                { label: 'Published', value: 'published' },
                { label: 'Draft', value: 'draft' }
              ]}
            />
            <div className="flex items-center rounded-full border border-neutral-30 dark:border-neutral-500 max-w-[250px] w-full py-2 px-5">
              <input type="text" placeholder="Search" className="w-full bg-transparent" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <i className="las la-search text-lg"></i>
            </div>
          </div>
        </div>
        {/* product list */}
        <div className="checkboxes-container overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="text-left">
              <tr className="bg-neutral-20 dark:bg-neutral-903">
                <th className={`px-6 duration-300 py-5`}>
                  <label htmlFor="checkbox2" className="option">
                    <input type="checkbox" id="checkbox2" checked={isAllChecked()} onChange={handleSelect} name="select-all" />
                    <span className="checkbox primary"></span>
                  </label>
                </th>
                <th className={`px-6 duration-300 py-5`}>Product</th>
                <th className={`px-6 duration-300 py-5`}>Created At</th>
                <th className={`px-6 duration-300 py-5`}>Stock</th>
                <th className={`px-6 duration-300 py-5`}>Price</th>
                <th className={`px-6 duration-300 py-5`}>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className={`border-b border-neutral-30 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:hover:bg-neutral-903 ${product.checked ? 'bg-primary-50' : 'bg-neutral-0 dark:bg-neutral-904'}`}>
                  <td className={`px-6 py-2 lg:py-3`}>
                    <label htmlFor={`${product.id}`} className="option">
                      <input type="checkbox" id={`${product.id}`} name={`${product.id}`} onChange={handleSelect} checked={product.checked} />
                      <span className="checkbox primary"></span>
                    </label>
                  </td>
                  <td className={`px-6 py-2 lg:py-3`}>
                    <Link to="/product-details" className="flex items-center gap-3">
                      <img src={product.img} width="60" className="rounded" alt="product image" />
                      <div>
                        <p className="m-text mb-1 font-medium">{product.title}</p>
                        <span className="text-xs">{product.category}</span>
                      </div>
                    </Link>
                  </td>
                  <td className={`px-6 py-2 lg:py-3`}>
                    <div>
                      <p className="m-text font-medium mb-1">{product.createdAtDate}</p>
                      <span className="text-xs">{product.createdAtTime}</span>
                    </div>
                  </td>
                  <td className={`px-6 py-2 lg:py-3`}>
                    <span>{product.stock}</span>
                  </td>
                  <td className={`px-6 py-2 lg:py-3`}>
                    <span>{product.price}</span>
                  </td>
                  <td className={`px-6 py-2 lg:py-3`}>
                    {product.status === 'Published' && <span className="py-2 px-5 rounded-3xl text-xs text-info-300 bg-info-300/10 border border-neutral-30 dark:border-neutral-500">Published</span>}
                    {product.status === 'Draft' && <span className="py-2 px-5 rounded-3xl text-xs text-neutral-100 dark:text-neutral-50 bg-neutral-40 dark:bg-neutral-400 border border-neutral-30 dark:border-neutral-500">Draft</span>}
                  </td>
                  <td>
                    <VerticalOptions />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
            <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-5">
              <div className="flex gap-4 items-center">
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
                </button>
                <button>
                  <i className="las la-angle-right text-xl rtl:rotate-180"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductList
