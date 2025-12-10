import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import React, { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'
import { Link } from 'react-router-dom'
const orderList = [
  {
    id: '#231202',
    opened: false,
    customer: {
      name: 'Jenny Wilson',
      email: 'jenny@example.com',
      avatar: '/images/users/user-sm-1.png'
    },
    date: {
      full: '17 Feb 2024',
      time: '12:00 AM'
    },
    itemCount: 3,
    price: '$25.00',
    status: 'Completed',
    items: [
      {
        name: 'Nike New Shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-1.png',
        quantity: 5,
        price: '$17.84'
      },
      {
        name: 'Brand new shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-2.png',
        quantity: 5,
        price: '$17.84'
      }
    ]
  },
  {
    id: '#231201',
    opened: false,
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/images/users/user-sm-2.png'
    },
    date: {
      full: '19 Feb 2024',
      time: '12:00 AM'
    },
    itemCount: 3,
    price: '$25.00',
    status: 'Refunded',
    items: [
      {
        name: 'Nike New Shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-1.png',
        quantity: 5,
        price: '$17.84'
      }
    ]
  },
  {
    id: '#231209',
    opened: false,
    customer: {
      name: 'Amir Jaman',
      email: 'amir@example.com',
      avatar: '/images/users/user-sm-3.png'
    },
    date: {
      full: '17 Feb 2024',
      time: '12:00 AM'
    },
    itemCount: 3,
    price: '$25.00',
    status: 'Completed',
    items: [
      {
        name: 'Nike New Shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-1.png',
        quantity: 5,
        price: '$17.84'
      },
      {
        name: 'Brand new shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-2.png',
        quantity: 5,
        price: '$17.84'
      }
    ]
  },
  {
    id: '#231219',
    opened: false,
    customer: {
      name: 'Ahmed Shamim',
      email: 'ahmed@example.com',
      avatar: '/images/users/user-sm-5.png'
    },
    date: {
      full: '17 Feb 2024',
      time: '12:00 AM'
    },
    itemCount: 3,
    price: '$25.00',
    status: 'Cancelled',
    items: [
      {
        name: 'Brand new shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-2.png',
        quantity: 5,
        price: '$17.84'
      }
    ]
  },
  {
    id: '#231207',
    opened: false,
    customer: {
      name: 'Taylor Otwel',
      email: 'taylor@example.com',
      avatar: '/images/users/user-sm-6.png'
    },
    date: {
      full: '17 Feb 2024',
      time: '12:00 AM'
    },
    itemCount: 3,
    price: '$25.00',
    status: 'Pending',
    items: [
      {
        name: 'Nike New Shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-1.png',
        quantity: 5,
        price: '$17.84'
      }
    ]
  },
  {
    id: '#231206',
    opened: false,
    customer: {
      name: 'Adam Athan',
      email: 'adam@example.com',
      avatar: '/images/users/user-sm-3.png'
    },
    date: {
      full: '17 Feb 2024',
      time: '12:00 AM'
    },
    itemCount: 3,
    price: '$25.00',
    status: 'Completed',
    items: [
      {
        name: 'Nike New Shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-1.png',
        quantity: 5,
        price: '$17.84'
      },
      {
        name: 'Brand new shoe',
        category: 'Shoe',
        image: '/images/products/product-sm-2.png',
        quantity: 5,
        price: '$17.84'
      }
    ]
  },
  {
    id: '#231205',
    opened: false,
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      avatar: '/images/users/user-sm-4.png'
    },
    date: {
      full: '18 Feb 2024',
      time: '10:30 AM'
    },
    itemCount: 2,
    price: '$30.50',
    status: 'Refunded',
    items: [
      {
        name: 'Adidas Running Shoes',
        category: 'Shoe',
        image: '/images/products/product-sm-3.png',
        quantity: 2,
        price: '$30.50'
      }
    ]
  },
  {
    id: '#231204',
    opened: false,
    customer: {
      name: 'Michael Brown',
      email: 'michael@example.com',
      avatar: '/images/users/user-sm-7.png'
    },
    date: {
      full: '16 Feb 2024',
      time: '3:45 PM'
    },
    itemCount: 1,
    price: '$15.99',
    status: 'Refunded',
    items: [
      {
        name: 'Puma T-Shirt',
        category: 'Apparel',
        image: '/images/products/product-sm-4.png',
        quantity: 1,
        price: '$15.99'
      }
    ]
  },
  {
    id: '#231203',
    opened: false,
    customer: {
      name: 'Emily Davis',
      email: 'emily@example.com',
      avatar: '/images/users/user-sm-8.png'
    },
    date: {
      full: '15 Feb 2024',
      time: '9:15 AM'
    },
    itemCount: 4,
    price: '$75.00',
    status: 'Pending',
    items: [
      {
        name: 'Nike Basketball',
        category: 'Sports Equipment',
        image: '/images/products/product-sm-5.png',
        quantity: 1,
        price: '$29.99'
      },
      {
        name: 'Adidas Socks',
        category: 'Apparel',
        image: '/images/products/product-sm-6.png',
        quantity: 3,
        price: '$15.00'
      }
    ]
  },
  {
    id: '#231200',
    opened: false,
    customer: {
      name: 'David Wilson',
      email: 'david@example.com',
      avatar: '/images/users/user-sm-9.png'
    },
    date: {
      full: '14 Feb 2024',
      time: '2:00 PM'
    },
    itemCount: 2,
    price: '$120.00',
    status: 'Completed',
    items: [
      {
        name: 'Under Armour Hoodie',
        category: 'Apparel',
        image: '/images/products/product-sm-3.png',
        quantity: 1,
        price: '$65.00'
      },
      {
        name: 'Nike Running Shorts',
        category: 'Apparel',
        image: '/images/products/product-sm-5.png',
        quantity: 1,
        price: '$55.00'
      }
    ]
  }
]
const OrderList = () => {
  const [activeTab, setActiveTab] = useState('All')
  const [orders, setOrders] = useState(orderList)

  const handleOpen = (id: string) => {
    const newOrders = orders.map((order) => {
      if (order.id === id) {
        return { ...order, opened: !order.opened }
      }
      return order
    })
    setOrders(newOrders)
  }
  const handleFilter = (status: string) => {
    setActiveTab(status)
    if (status === 'All') {
      setOrders(orderList)
    } else {
      const newOrders = orderList.filter((order) => order.status === status)
      setOrders(newOrders)
    }
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Order List" items={['Pages', 'Order List']} />

      <div className="white-box">
        <div className="flex justify-between items-center bb-dashed-n30">
          <h4>Order List</h4>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <span>Sort By : </span>
              <CustomSelect
                options={[
                  { label: 'All', value: 'all' },
                  { label: 'New', value: 'new' },
                  { label: 'Old', value: 'old' }
                ]}
              />
            </div>
          </div>
        </div>

        {/* <!-- Tabs --> */}
        <div className="bb-dashed-n30">
          <div className="col-span-12 flex max-w-max flex-wrap gap-4 rounded-xl md:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            {['All', 'Pending', 'Completed', 'Cancelled', 'Refunded'].map((tab) => (
              <button key={tab} className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab == tab ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`} onClick={() => handleFilter(tab)}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        {/* <!-- filter --> */}
        <div className="flex justify-between max-md:flex-wrap items-center gap-4 xxl:gap-6 mb-6">
          <div className="flex max-md:w-full items-center rounded-full border border-neutral-30 dark:border-neutral-500 md:max-w-[220px] w-full py-2.5 px-5">
            <input type="date" placeholder="Start Date" className="w-full bg-transparent" />
          </div>
          <div className="flex max-md:w-full items-center rounded-full border border-neutral-30 dark:border-neutral-500 md:max-w-[220px] w-full py-2.5 px-5">
            <input type="date" placeholder="End Date" className="w-full bg-transparent" />
          </div>
          <div className="grow flex items-center gap-4">
            <div className="flex grow items-center rounded-full border border-neutral-30 dark:border-neutral-500 w-full py-2 px-5">
              <input type="text" placeholder="Search" className="w-full bg-transparent" />
              <i className="las la-search text-lg"></i>
            </div>
          </div>
        </div>
        {/* <!-- search results --> */}
        {activeTab != 'All' && (
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4 xl:mb-6">
            <p>{orders.length} results found</p>
            <div className="flex items-center gap-4">
              <span>Status: </span>
              <div className="chip soft-default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>{activeTab}</span>
                <span onClick={() => handleFilter('All')} className="icon cursor-pointer">
                  <i className="las la-times"></i>
                </span>
              </div>
              <button onClick={() => handleFilter('All')} className="flex items-center gap-2 text-error-300 font-semibold text-sm">
                <i className="las la-trash text-base"></i>
                Clear
              </button>
            </div>
          </div>
        )}
        {/* <!-- product list --> */}
        <div className="checkboxes-container overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="text-left">
              <tr className="bg-neutral-20 dark:bg-neutral-903">
                <th className="px-6 py-3.5 duration-300">
                  <label htmlFor="checkbox2" className="option">
                    <input type="checkbox" id="checkbox2" aria-checked="false" />
                    <span className="checkbox default"></span>
                  </label>
                </th>
                <th className="px-6 py-3.5 duration-300">Order</th>
                <th className="px-6 py-3.5 duration-300">Customer</th>
                <th className="px-6 py-3.5 duration-300">Date</th>
                <th className="px-6 py-3.5 duration-300">Item</th>
                <th className="px-6 py-3.5 duration-300">Price</th>
                <th className="px-6 py-3.5 duration-300">Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map(({ id, customer, date, itemCount, price, status, items, opened }) => (
                <React.Fragment key={id}>
                  <tr className={`${opened ? 'bg-primary-5' : ''} border-b border-neutral-30 duration-300 dark:border-neutral-500 `}>
                    <td className="px-6 py-3.5">
                      <label htmlFor="#231201" className="option">
                        <input type="checkbox" id="#231201" aria-checked="false" />
                        <span className="checkbox default"></span>
                      </label>
                    </td>
                    <td className="px-6 py-3.5">
                      <span>{id}</span>
                    </td>
                    <td className="px-6 py-3.5 flex items-center gap-3">
                      <img src="/images/users/user-sm-1.png" width="32" className="rounded-full" alt="" />
                      <div>
                        <p className="m-text mb-1 font-medium">{customer.name}</p>
                        <span className="text-xs">{customer.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5">
                      <div>
                        <p className="m-text font-medium mb-1">{date.full}</p>
                        <span className="text-xs">{date.time}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5">
                      <span>{itemCount}</span>
                    </td>
                    <td className="px-6 py-3.5">
                      <span>{price}</span>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className={`py-2 px-5 rounded-3xl text-xs border ${status == 'Completed' ? 'text-success-300 bg-success-300/10 border-success-300/20' : status == 'Pending' ? 'text-warning-300 bg-warning-300/10 border-warning-300/20' : status == 'Cancelled' ? 'text-error-300 bg-error-300/10 border-error-300/20' : 'text-primary-300 bg-primary-300/10 border-primary-300/20'}`}>
                        {status}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <button onClick={() => handleOpen(id)} className="size-10 rounded-full hover:bg-primary-50 duration-300 f-center">
                          <i className={`las duration-300 ${opened ? 'la-angle-up' : 'la-angle-down'} text-lg`}></i>
                        </button>
                        <RowOption />
                      </div>
                    </td>
                  </tr>
                  {opened && (
                    <tr>
                      <td colSpan={8}>
                        <div className="flex w-full">
                          <div className="w-full overflow-x-auto">
                            <table className="w-full whitespace-nowrap">
                              <tbody>
                                {items.map(({ name, category, image, quantity, price }) => (
                                  <tr className="border-b border-neutral-30 dark:border-neutral-500 bg-neutral-0 dark:bg-neutral-904">
                                    <td className="px-6 py-3 flex items-center gap-3">
                                      <img src={image} width="60" height="40" className="rounded" alt="" />
                                      <div>
                                        <p className="m-text mb-1 font-medium">{name}</p>
                                        <span className="text-xs">{category}</span>
                                      </div>
                                    </td>
                                    <td className="px-6 py-3"> {quantity} x5</td>
                                    <td className="px-6 py-3">{price}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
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
  )
}

export default OrderList

const RowOption = () => {
  const [open, setOpen] = useState(false)
  return (
    <OutsideClickHandler onOutsideClick={() => setOpen(false)}>
      <div className={`relative flex justify-center`}>
        <i onClick={() => setOpen(!open)} className="las la-ellipsis-v cursor-pointer text-2xl"></i>
        <ul className={`horiz-option ${open ? 'show' : 'hide'}`}>
          <li>
            <Link to="/order-details" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
              <i className="las la-eye text-xl"></i> View{' '}
            </Link>
          </li>
          <li>
            <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
              <i className="las la-trash text-xl"></i> Delete{' '}
            </span>
          </li>
        </ul>
      </div>
    </OutsideClickHandler>
  )
}
