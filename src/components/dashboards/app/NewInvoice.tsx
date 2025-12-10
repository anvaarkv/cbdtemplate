import CustomSelect from '@/components/shared/CustomSelect'
import VerticalOptions from '@/components/shared/VerticalOptions'

const NewInvoice = () => {
  const invoiceData = [
    { id: '#105986', category: 'Mac', price: '$2,000', status: 'Paid', statusClass: 'text-primary-300 bg-primary-50' },
    { id: '#105986', category: 'Mac', price: '$2,000', status: 'Out of Stock', statusClass: 'text-error-300 bg-error-50' },
    { id: '#105986', category: 'Windows', price: '$2,000', status: 'In Progress', statusClass: 'text-warning-300 bg-warning-50' },
    { id: '#105986', category: 'Windows', price: '$2,000', status: 'Out of Stock', statusClass: 'text-error-300 bg-error-50' },
    { id: '#105986', category: 'Mac', price: '$2,000', status: 'Out of Stock', statusClass: 'text-error-300 bg-error-50' },
    { id: '#105986', category: 'Linux', price: '$2,000', status: 'Paid', statusClass: 'text-primary-300 bg-primary-50' },
    { id: '#105986', category: 'Android', price: '$2,000', status: 'Paid', statusClass: 'text-primary-300 bg-primary-50' }
  ]

  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8">
      <div className="white-box">
        <div className="bb-dashed-n30 flex sm:justify-between gap-4 flex-col sm:flex-row justify-center items-center">
          <h4>New Invoice</h4>
          <div className="flex items-center gap-3">
            <span>Sort By : </span>
            <CustomSelect
              options={[
                { label: 'Last 15 Days', value: 'day' },
                { label: 'Last 1 Month', value: 'week' },
                { label: 'Last 6 Month', value: 'year' }
              ]}
            />
          </div>
        </div>
        <div className="checkboxes-container overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="text-left">
              <tr className="bg-neutral-20 dark:bg-neutral-903">
                <th className="px-6 py-3.5 duration-300">Invoice ID</th>
                <th className="px-6 py-3.5 duration-300">Category</th>
                <th className="px-6 py-3.5 duration-300">Price</th>
                <th className="px-6 py-3.5 duration-300">Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.map((invoice, index) => (
                <tr key={index} className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                  <td className="px-6 py-3.5">
                    <span>{invoice.id}</span>
                  </td>
                  <td className="px-6 py-3.5">{invoice.category}</td>
                  <td className="px-6 py-3.5">
                    <span>{invoice.price}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`py-2 px-5 rounded-3xl text-xs ${invoice.statusClass} border border-neutral-30 dark:border-neutral-500`}>{invoice.status}</span>
                  </td>
                  <td>
                    <div className="flex justify-center min-w-16">
                      <VerticalOptions />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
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
  )
}

export default NewInvoice
