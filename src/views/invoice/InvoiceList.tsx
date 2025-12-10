import ProgressChart from '@/components/dashboards/booking/ProgressChart'
import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const list = [
  { id: '#854587', checked: false, name: 'Jenny Wilson', createdAtDate: '17 Feb 2024', createdAtTime: '12:23 AM', dueDate: '17 Feb 2024', dueTime: '12:23 AM', img: '/images/users/user-sm-1.png', amount: '$4,576,158', sent: 3, price: '$25.00', status: 'Draft' },
  { id: '#854588', checked: false, name: 'Mary Cousar', createdAtDate: '18 Feb 2024', createdAtTime: '2:45 PM', dueDate: '18 Feb 2024', dueTime: '2:45 PM', img: '/images/users/user-sm-2.png', amount: '$2,867,459', sent: 2, price: '$35.00', status: 'Overdue' },
  { id: '#854589', checked: false, name: 'David Buckley', createdAtDate: '19 Feb 2024', createdAtTime: '9:12 AM', dueDate: '19 Feb 2024', dueTime: '9:12 AM', img: '/images/users/user-sm-3.png', amount: '$1,275,968', sent: 1, price: '$45.00', status: 'Paid' },
  { id: '#854590', checked: false, name: 'Lisa Muller', createdAtDate: '20 Feb 2024', createdAtTime: '6:30 PM', dueDate: '20 Feb 2024', dueTime: '6:30 PM', img: '/images/users/user-sm-4.png', amount: '$3,548,297', sent: 4, price: '$20.00', status: 'Pending' },
  { id: '#854591', checked: false, name: 'Brian Good', createdAtDate: '21 Feb 2024', createdAtTime: '11:15 AM', dueDate: '21 Feb 2024', dueTime: '11:15 AM', img: '/images/users/user-sm-5.png', amount: '$5,762,354', sent: 5, price: '$30.00', status: 'Draft' },
  { id: '#854592', checked: false, name: 'Amanda Lee', createdAtDate: '22 Feb 2024', createdAtTime: '3:45 PM', dueDate: '22 Feb 2024', dueTime: '3:45 PM', img: '/images/users/user-sm-6.png', amount: '$1,987,652', sent: 2, price: '$40.00', status: 'Overdue' },
  { id: '#854593', checked: false, name: 'John Smith', createdAtDate: '23 Feb 2024', createdAtTime: '8:00 AM', dueDate: '23 Feb 2024', dueTime: '8:00 AM', img: '/images/users/user-sm-1.png', amount: '$4,235,789', sent: 4, price: '$55.00', status: 'Paid' },
  { id: '#854594', checked: false, name: 'Emily Roberts', createdAtDate: '24 Feb 2024', createdAtTime: '10:30 PM', dueDate: '24 Feb 2024', dueTime: '10:30 PM', img: '/images/users/user-sm-2.png', amount: '$2,145,678', sent: 3, price: '$65.00', status: 'Pending' },
  { id: '#854595', checked: false, name: 'Michael Johnson', createdAtDate: '25 Feb 2024', createdAtTime: '5:15 PM', dueDate: '25 Feb 2024', dueTime: '5:15 PM', img: '/images/users/user-sm-3.png', amount: '$6,789,012', sent: 6, price: '$75.00', status: 'Draft' },
  { id: '#854596', checked: false, name: 'Jessica Davis', createdAtDate: '26 Feb 2024', createdAtTime: '1:45 AM', dueDate: '26 Feb 2024', dueTime: '1:45 AM', img: '/images/users/user-sm-4.png', amount: '$3,456,789', sent: 4, price: '$85.00', status: 'Overdue' },
  { id: '#854597', checked: false, name: 'Andrew Wilson', createdAtDate: '27 Feb 2024', createdAtTime: '7:30 PM', dueDate: '27 Feb 2024', dueTime: '7:30 PM', img: '/images/users/user-sm-5.png', amount: '$1,234,567', sent: 2, price: '$95.00', status: 'Paid' },
  { id: '#854598', checked: false, name: 'Sarah Thompson', createdAtDate: '28 Feb 2024', createdAtTime: '9:00 AM', dueDate: '28 Feb 2024', dueTime: '9:00 AM', img: '/images/users/user-sm-6.png', amount: '$5,678,901', sent: 5, price: '$105.00', status: 'Pending' },
  { id: '#854599', checked: false, name: 'Daniel Williams', createdAtDate: '01 Mar 2024', createdAtTime: '3:30 PM', dueDate: '01 Mar 2024', dueTime: '3:30 PM', img: '/images/users/user-sm-1.png', amount: '$2,345,678', sent: 3, price: '$115.00', status: 'Draft' },
  { id: '#854600', checked: false, name: 'Olivia Jones', createdAtDate: '02 Mar 2024', createdAtTime: '11:45 AM', dueDate: '02 Mar 2024', dueTime: '11:45 AM', img: '/images/users/user-sm-2.png', amount: '$6,789,012', sent: 6, price: '$125.00', status: 'Overdue' },
  { id: '#854601', checked: false, name: 'Matthew Brown', createdAtDate: '03 Mar 2024', createdAtTime: '8:15 PM', dueDate: '03 Mar 2024', dueTime: '8:15 PM', img: '/images/users/user-sm-3.png', amount: '$4,567,890', sent: 4, price: '$135.00', status: 'Paid' },
  { id: '#854602', checked: false, name: 'Sophia Garcia', createdAtDate: '04 Mar 2024', createdAtTime: '2:00 AM', dueDate: '04 Mar 2024', dueTime: '2:00 AM', img: '/images/users/user-sm-4.png', amount: '$1,234,567', sent: 2, price: '$145.00', status: 'Pending' },
  { id: '#854603', checked: false, name: 'Jacob Miller', createdAtDate: '05 Mar 2024', createdAtTime: '6:45 PM', dueDate: '05 Mar 2024', dueTime: '6:45 PM', img: '/images/users/user-sm-5.png', amount: '$7,890,123', sent: 7, price: '$155.00', status: 'Draft' }
]
const invoiceCategories = [
  { title: 'Total Income', amount: '$981.56', count: 40, color: '#488DE7', progress: 43.5 },
  { title: 'Paid Invoices', amount: '$421.56', count: 54, color: '#A967FB', progress: 55.5 },
  { title: 'Pending Invoices', amount: '$541.56', count: 36, color: '#CB9C43', progress: 66.5 },
  { title: 'Overdue Invoices', amount: '$721.56', count: 25, color: '#FA8166', progress: 77.5 },
  { title: 'Draft Invoices', amount: '$651.56', count: 12, color: '#727781', progress: 65.5 }
]
const InvoiceList = () => {
  const [activeTab, setActiveTab] = useState('All')
  const [invoices, setInvoices] = useState(list)
  const [filteredInvoices, setFilteredInvoices] = useState(invoices)

  const filterInvoiceByStatus = (status: string) => {
    setActiveTab(status)
    if (status === 'All') {
      setFilteredInvoices(invoices)
    } else {
      setFilteredInvoices(invoices.filter((invoice) => invoice.status === status))
    }
  }

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setFilteredInvoices((prevInvoices) => prevInvoices.map((invoice) => ({ ...invoice, checked })))
    } else {
      setFilteredInvoices((prevInvoices) => prevInvoices.map((invoice) => (invoice.id === name ? { ...invoice, checked } : invoice)))
    }
  }

  const isAllChecked = () => {
    return filteredInvoices.every((item) => item.checked === true)
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Invoices" items={['Invoice', 'List']} />

      <div className="grid grid-cols-12 gap-4 xxl:gap-6">
        <div className="col-span-12 grid grid-cols-12 4xl:grid-cols-10 gap-4 xxl:gap-6">
          {invoiceCategories.map(({ title, amount, progress, count, color }, index) => (
            <div key={index} className="col-span-12 sm:col-span-6 lg:col-span-4 xxxl:col-span-3 4xl:col-span-2">
              <div className="white-box xl:p-6">
                <p className="m-text font-medium bb-dashed-n30">{title}</p>
                <div className="flex justify-between items-center">
                  <div className="grow">
                    <h4 className="mb-4">{amount}</h4>
                    <p className="m-text">{count} Invoices</p>
                  </div>
                  <ProgressChart color={color} progress={progress} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="col-span-12">
          <div className="white-box">
            <div className="flex justify-between items-center bb-dashed-n30">
              <h4>Invoice List</h4>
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
                {['All', 'Paid', 'Pending', 'Overdue', 'Draft'].map((tab, index) => (
                  <button key={index} className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab == tab ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`} onClick={() => filterInvoiceByStatus(tab)}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            {/* <!-- filter --> */}
            <div className="flex justify-between max-lg:flex-wrap items-center gap-4 xxl:gap-6 mb-6">
              <div className="relative col-span-1 lg:max-w-[220px] w-full">
                <CustomSelect
                  controlClassName="!rounded-3xl !py-1 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Web Design', value: 'web-design' },
                    { label: 'Web Development', value: 'web-development' },
                    { label: 'Graphic Design', value: 'graphic-design' },
                    { label: 'SEO', value: 'seo' },
                    { label: 'Marketing', value: 'marketing' }
                  ]}
                />
              </div>
              <div className="flex items-center rounded-full border border-neutral-30 dark:border-neutral-500 lg:max-w-[220px] w-full py-2.5 px-5">
                <input type="date" placeholder="Start Date" className="w-full bg-transparent" />
              </div>
              <div className="flex items-center rounded-full border border-neutral-30 dark:border-neutral-500 lg:max-w-[220px] w-full py-2.5 px-5">
                <input type="text" placeholder="End Date" className="w-full bg-transparent" />
              </div>
              <div className="flex gap-4 xxl:gap-6 items-center grow">
                <div className="flex grow items-center rounded-full border border-neutral-30 dark:border-neutral-500 w-full py-2 px-5">
                  <input type="text" placeholder="Search" className="w-full bg-transparent" />
                  <i className="las la-search text-lg"></i>
                </div>
                <button>
                  <VerticalOptions />
                </button>
              </div>
            </div>

            {/* <!-- search results --> */}
            {activeTab != 'All' && (
              <div className="flex flex-wrap justify-between items-center gap-3 mb-4 xl:mb-6">
                <p>
                  <span>{filteredInvoices.length}</span> results found
                </p>
                <div className="flex items-center gap-4">
                  <span>Status: </span>
                  <div className="chip soft-default">
                    <span className="icon">
                      <i className="las la-layer-group"></i>
                    </span>
                    <span>{activeTab}</span>
                    <span onClick={() => filterInvoiceByStatus('All')} className="icon cursor-pointer">
                      <i className="las la-times"></i>
                    </span>
                  </div>
                  <button onClick={() => filterInvoiceByStatus('All')} className="flex items-center gap-2 text-error-300 font-semibold text-sm">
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
                    <th className="px-6 py-4 duration-300">
                      <label htmlFor="checkbox2" className="option">
                        <input type="checkbox" id="checkbox2" onChange={handleSelect} checked={isAllChecked()} name="select-all" aria-checked="false" />
                        <span className="checkbox primary"></span>
                      </label>
                    </th>
                    <th className="px-6 py-4 duration-300">Customer</th>
                    <th className="px-6 py-4 duration-300">Create</th>
                    <th className="px-6 py-4 duration-300">Due</th>
                    <th className="px-6 py-4 duration-300">Amount</th>
                    <th className="px-6 py-4 duration-300">Sent</th>
                    <th className="px-6 py-4 duration-300">Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice, index) => (
                    <tr key={index} className="border-b border-neutral-30 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:hover:bg-neutral-903">
                      <td className="px-6 py-3.5">
                        <label htmlFor={invoice.id} className="option">
                          <input type="checkbox" id={invoice.id} onChange={handleSelect} checked={invoice.checked} name={invoice.id} aria-checked="false" />
                          <span className="checkbox primary"></span>
                        </label>
                      </td>
                      <td className="px-6 py-3.5">
                        <Link to="/invoice-details" className="flex items-center gap-3">
                          <img width="32" height="32" src={invoice.img} className="rounded-full" alt="" />
                          <div>
                            <p className="m-text mb-1 font-medium">{invoice.name}</p>
                            <span className="text-xs">{invoice.id}</span>
                          </div>
                        </Link>
                      </td>
                      <td className="px-6 py-3.5">
                        <div>
                          <p className="m-text font-medium mb-1">{invoice.createdAtDate}</p>
                          <span className="text-xs">{invoice.createdAtTime}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <div>
                          <p className="m-text font-medium mb-1">{invoice.dueDate}</p>
                          <span className="text-xs">{invoice.dueTime}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span>{invoice.amount}</span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span>{invoice.sent}</span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`py-2 px-5 rounded-3xl text-xs border ${invoice.status == 'Draft' ? 'text-neutral-100 dark:text-neutral-50 bg-neutral-40 dark:bg-neutral-400 border-neutral-30 dark:border-neutral-500' : invoice.status == 'Paid' ? 'text-success-300 bg-success-300/10 border-success-75' : invoice.status == 'Pending' ? 'text-warning-300 bg-warning-300/10 border-warning-75' : 'text-error-300 bg-error-300/10 border-error-50'}`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td>
                        <VerticalOptions />
                      </td>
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

export default InvoiceList
