import BreadCrumb from '@/components/shared/BreadCrumb'
import VerticalOptions from '@/components/shared/VerticalOptions'
import React, { useState } from 'react'

const Referrals = () => {
  const [users, setUsers] = useState([
    { id: 1, checked: false, user: 'Edward Frazier', img: '/images/users/user-sm-1.png', email: 'example@email.com', referralId: '334239', date: '25/06/24', value: '$4,576,214', earnings: '$8.99', status: 'Published' },
    { id: 2, checked: false, user: 'Olivia Johnson', img: '/images/users/user-sm-2.png', email: 'example2@email.com', referralId: '123456', date: '26/06/24', value: '$2,345,678', earnings: '$12.45', status: 'Pending' },
    { id: 3, checked: false, user: 'Michael Thompson', img: '/images/users/user-sm-3.png', email: 'example3@email.com', referralId: '789012', date: '27/06/24', value: '$1,234,567', earnings: '$6.78', status: 'Published' },
    { id: 4, checked: false, user: 'Emily Davis', img: '/images/users/user-sm-4.png', email: 'example4@email.com', referralId: '345678', date: '28/06/24', value: '$7,890,123', earnings: '$21.99', status: 'Pending' },
    { id: 5, checked: false, user: 'Jacob Martinez', img: '/images/users/user-sm-5.png', email: 'example5@email.com', referralId: '901234', date: '29/06/24', value: '$3,456,789', earnings: '$14.56', status: 'Published' },
    { id: 6, checked: false, user: 'Sophia Wilson', img: '/images/users/user-sm-6.png', email: 'example6@email.com', referralId: '567890', date: '30/06/24', value: '$5,678,901', earnings: '$18.23', status: 'Pending' }
  ])

  const [dense, setDense] = useState(false)

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setUsers(users.map((user) => ({ ...user, checked })))
    } else {
      setUsers(users.map((user) => (user.id === parseInt(name) ? { ...user, checked } : user)))
    }
  }

  const isAllChecked = () => users.every((item) => item.checked === true)

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Referrals" items={['Pages', 'Referrals']} />
      <div className="grid grid-cols-12 gap-4 xxl:gap-6">
        <div className="col-span-12 md:col-span-6 xxl:col-span-3 white-box xl:py-6">
          <p className="m-text font-medium bb-dashed-n30">Total Earning</p>
          <div className="flex items-center gap-4 xxl:gap-6">
            <span className="size-16 xl:size-[72px] rounded-full bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
              <i className="las la-wallet text-3xl xl:text-[44px]"></i>
            </span>
            <div>
              <h4 className="mb-4">$25,000</h4>
              <span className="flex items-center gap-1 text-primary-300">
                <i className="las la-arrow-up"></i> 77.8%
              </span>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 xxl:col-span-3 white-box xl:py-6">
          <p className="m-text font-medium bb-dashed-n30">Unpaid Earning</p>
          <div className="flex items-center gap-4 xxl:gap-6">
            <span className="size-16 xl:size-[72px] rounded-full bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
              <i className="las la-coins text-3xl xl:text-[44px]"></i>
            </span>
            <div>
              <h4 className="mb-4">$8,560</h4>
              <span className="flex items-center gap-1 text-warning-300">
                <i className="las la-arrows-alt-v"></i> 77.8%
              </span>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 xxl:col-span-3 white-box xl:py-6">
          <p className="m-text font-medium bb-dashed-n30">Signups</p>
          <div className="flex items-center gap-4 xxl:gap-6">
            <span className="size-16 xl:size-[72px] rounded-full bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
              <i className="las la-user-shield text-3xl xl:text-[44px]"></i>
            </span>
            <div>
              <h4 className="mb-4">2,367</h4>
              <span className="flex items-center gap-1 text-primary-300">
                <i className="las la-arrow-up"></i> 66.8%
              </span>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 xxl:col-span-3 white-box xl:py-6">
          <p className="m-text font-medium bb-dashed-n30">Conversion Rate</p>
          <div className="flex items-center gap-4 xxl:gap-6">
            <span className="size-16 xl:size-[72px] rounded-full bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
              <i className="las la-chart-bar text-3xl xl:text-[44px]"></i>
            </span>
            <div>
              <h4 className="mb-4">4.5%</h4>
              <span className="flex items-center gap-1 text-error-300">
                <i className="las la-arrow-down"></i> 77.8%
              </span>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6">
          <div className="white-box">
            <h4 className="mb-2">How to use</h4>
            <p className="m-text bb-dashed-n30">Integrate your referral code in 3 easy steps.</p>
            <div className="n20-box grid gap-4 xxxl:gap-8 justify-center items-center grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xxl:grid-cols-3 text-center">
              <div className="flex flex-col items-center">
                <span className="size-16 xl:size-[72px] rounded-full text-primary-300 f-center border border-primary-300 border-dashed">
                  <i className="las la-wallet text-3xl xl:text-[44px]"></i>
                </span>
                <h3 className="mt-6 xl:mt-8 mb-3">$50</h3>
                <p className="s-text">Create &amp; validate your referral link</p>
              </div>
              <div className="flex flex-col items-center">
                <span className="size-16 xl:size-[72px] rounded-full text-primary-300 f-center border border-primary-300 border-dashed">
                  <i className="las la-wallet text-3xl xl:text-[44px]"></i>
                </span>
                <h3 className="mt-6 xl:mt-8 mb-3">10%</h3>
                <p className="s-text">For every new signup you get</p>
              </div>
              <div className="flex flex-col items-center">
                <span className="size-16 xl:size-[72px] rounded-full text-primary-300 f-center border border-primary-300 border-dashed">
                  <i className="las la-wallet text-3xl xl:text-[44px]"></i>
                </span>
                <h3 className="mt-6 xl:mt-8 mb-3">$100</h3>
                <p className="s-text">Get other friends to generate link and get</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 flex flex-col gap-4 xxl:gap-6">
          <div className="white-box">
            <h4 className="mb-2">Invite your friends</h4>
            <p className="m-text bb-dashed-n30">Enter friend's email address and invite them</p>
            <div className="flex justify-between gap-4 xxl:gap-6 items-center">
              <div className="relative w-full grow flex items-center gap-4 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="email" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Email Address
                </label>
                <input type="text" id="email" placeholder="Enter Email..." className="w-full bg-transparent py-2 xl:py-3" />
              </div>
              <button className="btn-primary shrink-0">Submit</button>
            </div>
          </div>
          <div className="white-box">
            <h4 className="mb-2">Share the referral link</h4>
            <p className="m-text bb-dashed-n30">Share referral link in social media</p>
            <div className="flex justify-between gap-4 xxl:gap-6 items-center">
              <div className="relative w-full grow flex items-center gap-4 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="link" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Link
                </label>
                <input type="text" id="link" placeholder="Enter Link..." className="w-full bg-transparent py-2 xl:py-3" />
              </div>
              <a href="#" className="size-[52px] shrink-0 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 f-center text-primary-300 text-3xl">
                <i className="lab la-facebook-f"></i>
              </a>
              <a href="#" className="size-[52px] shrink-0 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 f-center text-primary-300 text-3xl">
                <i className="lab la-twitter"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="col-span-12">
          <div className="white-box">
            <div className="flex justify-between flex-wrap gap-4 items-center bb-dashed-n30">
              <h4>Referrad Users</h4>
              <div className="flex flex-wrap items-center gap-4">
                <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
                  <input type="text" className="px-4 py-1 w-full bg-transparent text-sm" placeholder="Search..." />
                  <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                    <i className="las la-search text-xl"></i>
                  </button>
                </form>
                <div className="flex items-center gap-3">
                  <span>Sort By : </span>
                  <select name="sort" className="nc-select n20">
                    <option value="all">All</option>
                    <option value="new">New</option>
                    <option value="old">Old</option>
                  </select>
                </div>
                <button className="btn-primary-soft xl:py-2.5">
                  <i className="las la-download"></i> Export
                </button>
              </div>
            </div>
            <div className="checkboxes-container overflow-x-auto">
              <table className="w-full whitespace-nowrap">
                <thead className="text-left">
                  <tr className="bg-neutral-20 dark:bg-neutral-903">
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-3'}`}>
                      <label htmlFor="checkbox2" className="option">
                        <input type="checkbox" id="checkbox2" checked={isAllChecked()} onChange={handleSelect} name="select-all" aria-checked="false" />
                        <span className="checkbox primary"></span>
                      </label>
                    </th>
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-5'}`}>User</th>
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-5'}`}>Referrad ID</th>
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-5'}`}>Date</th>
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-5'}`}>Value</th>
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-5'}`}>Earnings</th>
                    <th className={`px-6 duration-300 ${dense ? 'py-2' : 'py-5'}`}>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className={`border-b border-neutral-30 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:hover:bg-neutral-903 ${user.checked ? '!bg-primary-300/10' : 'bg-neutral-0 dark:bg-neutral-904'}`}>
                      <td className={`px-6 ${dense ? 'py-2' : 'py-3'}`}>
                        <label htmlFor={user.id.toString()} className="option">
                          <input type="checkbox" id={user.id.toString()} name={user.id.toString()} onChange={handleSelect} checked={user.checked} aria-checked="false" />
                          <span className="checkbox primary"></span>
                        </label>
                      </td>
                      <td>
                        <div className={`${dense ? 'py-2' : 'py-3'} flex items-center min-w-[230px] gap-3`}>
                          <img src={user.img} width="32" className="rounded-full shrink-0" alt="" />
                          <div>
                            <p className="m-text mb-1 font-medium">{user.user}</p>
                            <span className="text-xs">{user.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className={`px-6 ${dense ? 'py-2' : 'py-3'}`}>
                        <p className="m-text">{user.referralId}</p>
                      </td>
                      <td className={`px-6 ${dense ? 'py-2' : 'py-3'}`}>
                        <p className="m-text">{user.date}</p>
                      </td>
                      <td className={`px-6 ${dense ? 'py-2' : 'py-3'}`}>
                        <p className="m-text">{user.value}</p>
                      </td>
                      <td className={`px-6 ${dense ? 'py-2' : 'py-3'}`}>
                        <p className="m-text">{user.earnings}</p>
                      </td>
                      <td className={`px-6 ${dense ? 'py-2' : 'py-3'}`}>
                        {user.status === 'Published' && <span className="py-2 px-5 rounded-3xl text-xs text-info-300 bg-info-300/10 border border-neutral-30 dark:border-neutral-500">Paid</span>}
                        {user.status === 'Pending' && <span className="py-2 px-5 rounded-3xl text-xs text-warning-300 bg-warning-50 dark:bg-neutral-400 border border-neutral-30 dark:border-neutral-500">Pending</span>}
                      </td>
                      <td>
                        <VerticalOptions />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
                <label htmlFor="switch" className="switch flex">
                  <input id="switch" type="checkbox" checked={dense} onChange={(e) => setDense(e.target.checked)} />
                  <span className="inner primary"></span>
                  Dense
                </label>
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
      </div>
    </div>
  )
}

export default Referrals
