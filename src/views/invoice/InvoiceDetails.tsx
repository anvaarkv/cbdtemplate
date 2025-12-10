import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'

const InvoiceDetails = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Invoice Details" items={['Invoice', 'Details']} />

      <div className="white-box">
        <div className="flex justify-between flex-wrap gap-4 items-center bb-dashed-n30">
          <h4>Invoice Details</h4>
          <div className="flex items-center flex-wrap gap-4 xxl:gap-6">
            <button className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
              <i className="las la-pen"></i>
            </button>
            <button className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
              <i className="las la-eye"></i>
            </button>
            <button className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
              <i className="las la-download"></i>
            </button>
            <button className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
              <i className="las la-print"></i>
            </button>
            <button className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
              <i className="las la-paper-plane"></i>
            </button>
            <button className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
              <i className="las la-share-alt-square"></i>
            </button>
            <div className="w-[124px] relative">
              <CustomSelect
                controlClassName="!rounded-3xl !py-1 !border-neutral-30 dark:!border-neutral-500"
                options={[
                  { label: 'Paid', value: 'paid' },
                  { label: 'Unpaid', value: 'unpaid' },
                  { label: 'Pending', value: 'pending' },
                  { label: 'Overdue', value: 'overdue' }
                ]}
              />
            </div>
          </div>
        </div>
        <div className="white-box xxl:p-[60px]">
          <div className="flex justify-between flex-wrap gap-4 items-start mb-7 xxl:mb-10">
            <img src="/images/logo.png" className="dark:brightness-0 dark:invert" alt="" />
            <div className="flex flex-col items-end">
              <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-300/10 border border-neutral-30 dark:border-neutral-500">Paid</span>
              <h4 className="mt-4">INV-2099</h4>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-7 xxl:gap-10 mb-7 xxl:mb-10">
            <div>
              <p className="m-text font-medium mb-4">Invoice From</p>
              <p className="m-text">4140 Parker Rd. Allentown, New Mexico 31134</p>
            </div>
            <div>
              <p className="m-text font-medium mb-4">Invoice To</p>
              <p className="m-text">4140 Parker Rd. Allentown, New Mexico 31134</p>
            </div>
            <div>
              <p className="m-text font-medium mb-4">Create Date</p>
              <p className="m-text">08 Mar 2024</p>
            </div>
            <div>
              <p className="m-text font-medium mb-4">Due Date</p>
              <p className="m-text">25 Mar 2024</p>
            </div>
          </div>
          <div className="overflow-x-auto bb-dashed-n30 xxl:mb-10 xxl:pb-10">
            <table className="w-full whitespace-nowrap">
              <thead>
                <tr className="bg-neutral-20 dark:bg-neutral-903 text-start">
                  <th className="py-3 xl:py-5 px-4 xl:px-6">#</th>
                  <th className="py-3 xl:py-5 px-4 xl:px-6">Description</th>
                  <th className="py-3 xl:py-5 px-4 xl:px-6">Qty</th>
                  <th className="py-3 xl:py-5 px-4 xl:px-6">Unit Price</th>
                  <th className="py-3 xl:py-5 px-4 xl:px-6">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-neutral-30 dark:border-neutral-500">
                  <td className="px-4 m-text xl:px-6">1</td>
                  <td className="py-3 px-4 xl:px-6">
                    <div>
                      <p className="m-text font-medium mb-1">Everest Waterproof Hiking Boot</p>
                      <p className="text-xs">The sun slowly set over the horizon, painting the sky in vibrant hues of orange and pink</p>
                    </div>
                  </td>
                  <td className="px-4 m-text xl:px-6">5</td>
                  <td className="px-4 m-text xl:px-6">$500</td>
                  <td className="px-4 m-text xl:px-6">$1,500</td>
                </tr>
                <tr className="border-b border-neutral-30 dark:border-neutral-500">
                  <td className="px-4 m-text xl:px-6">2</td>
                  <td className="py-3 px-4 xl:px-6">
                    <div>
                      <p className="m-text font-medium mb-1">Luna Wireless Sleep Headphones</p>
                      <p className="text-xs">She eagerly opened the gift, her eyes sparkling with excitement.</p>
                    </div>
                  </td>
                  <td className="px-4 m-text xl:px-6">5</td>
                  <td className="px-4 m-text xl:px-6">$500</td>
                  <td className="px-4 m-text xl:px-6">$1,500</td>
                </tr>
                <tr className="border-b border-neutral-30 dark:border-neutral-500">
                  <td className="px-4 m-text xl:px-6">1</td>
                  <td className="py-3 px-4 xl:px-6">
                    <div>
                      <p className="m-text font-medium mb-1">CloudWalker Hiking Shoes</p>
                      <p className="text-xs">The old oak tree stood tall and majestic, its branches swaying gently in the breeze.</p>
                    </div>
                  </td>
                  <td className="px-4 m-text xl:px-6">5</td>
                  <td className="px-4 m-text xl:px-6">$500</td>
                  <td className="px-4 m-text xl:px-6">$1,500</td>
                </tr>
                <tr>
                  <td colSpan={3}></td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6">Subtotal</td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6">$1,800</td>
                </tr>
                <tr>
                  <td colSpan={3}></td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6">Shipping</td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6 text-error-300">-$52.17</td>
                </tr>
                <tr>
                  <td colSpan={3}></td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6">Discount</td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6 text-error-300">-$85.17</td>
                </tr>
                <tr>
                  <td colSpan={3}></td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6">Taxes</td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6">$68.17</td>
                </tr>
                <tr>
                  <td colSpan={3}></td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6 font-semibold">Discount</td>
                  <td className="px-4 m-text py-3 xl:py-5 xl:px-6 font-semibold">$2,304.84</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <p className="m-text font-medium mb-1 uppercase">notes</p>
              <p className="text-xs">We appreciate your business. Should you need us to add VAT or extra notes let us know!</p>
            </div>
            <div>
              <p className="m-text font-medium mb-1">Have a Question?</p>
              <p className="text-xs">support@demo.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InvoiceDetails
