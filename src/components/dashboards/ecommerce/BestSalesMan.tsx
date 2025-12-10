import CustomSelect from '@/components/shared/CustomSelect'

const BestSalesMan = () => {
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 bb-dashed-n30">
        <h4>Best Salesman</h4>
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
              <th className="px-6 py-3.5">Seller</th>
              <th className="px-6 py-3.5">Product</th>
              <th className="px-6 py-3.5">Country</th>
              <th className="px-6 py-3.5">Total</th>
              <th className="px-6 py-3.5">Rank</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2">
                  <img src="/images/users/user-sm-1.png" className="rounded-full" alt="" />
                  <span>Guy Hawkins</span>
                </div>
              </td>
              <td className="px-6 py-3.5">Headphone</td>
              <td className="px-6 py-3.5">
                <img src="/images/flag/flag-sm-1.png" className="rounded-full" alt="" />
              </td>
              <td className="px-6 py-3.5">
                <span>$2,000</span>
              </td>
              <td className="px-6 py-3.5">
                <span className="py-2 px-5 rounded-3xl text-xs text-primary-300 bg-primary-50 border border-neutral-30 dark:border-neutral-500">Top 01</span>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2">
                  <img src="/images/users/user-sm-2.png" className="rounded-full" alt="" />
                  <span>Albert Flores</span>
                </div>
              </td>
              <td className="px-6 py-3.5">Cell Phone</td>
              <td className="px-6 py-3.5">
                <img src="/images/flag/flag-sm-2.png" className="rounded-full" alt="" />
              </td>
              <td className="px-6 py-3.5">
                <span>$8,000</span>
              </td>
              <td className="px-6 py-3.5">
                <span className="py-2 px-5 rounded-3xl text-xs text-secondary-300 bg-secondary-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 02</span>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2">
                  <img src="/images/users/user-sm-3.png" className="rounded-full" alt="" />
                  <span>Elenor Pena</span>
                </div>
              </td>
              <td className="px-6 py-3.5">Earnings</td>
              <td className="px-6 py-3.5">
                <img src="/images/flag/flag-sm-3.png" className="rounded-full" alt="" />
              </td>
              <td className="px-6 py-3.5">
                <span>$3,000</span>
              </td>
              <td className="px-6 py-3.5">
                <span className="py-2 px-5 rounded-3xl text-xs text-warning-300 bg-warning-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 03</span>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2">
                  <img src="/images/users/user-sm-4.png" className="rounded-full" alt="" />
                  <span>Ralph Edwards</span>
                </div>
              </td>
              <td className="px-6 py-3.5">Headphone</td>
              <td className="px-6 py-3.5">
                <img src="/images/flag/flag-sm-4.png" className="rounded-full" alt="" />
              </td>
              <td className="px-6 py-3.5">
                <span>$4,000</span>
              </td>
              <td className="px-6 py-3.5">
                <span className="py-2 px-5 rounded-3xl text-xs text-error-300 bg-error-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 04</span>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2">
                  <img src="/images/users/user-sm-5.png" className="rounded-full" alt="" />
                  <span>Arlene McCoy</span>
                </div>
              </td>
              <td className="px-6 py-3.5">CAP</td>
              <td className="px-6 py-3.5">
                <img src="/images/flag/flag-sm-5.png" className="rounded-full" alt="" />
              </td>
              <td className="px-6 py-3.5">
                <span>$5,000</span>
              </td>
              <td className="px-6 py-3.5">
                <span className="py-2 px-5 rounded-3xl text-xs text-info-300 bg-info-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 05</span>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2">
                  <img src="/images/users/user-sm-6.png" className="rounded-full" alt="" />
                  <span>Jerome Bell</span>
                </div>
              </td>
              <td className="px-6 py-3.5">Branded Shoes</td>
              <td className="px-6 py-3.5">
                <img src="/images/flag/flag-sm-6.png" className="rounded-full" alt="" />
              </td>
              <td className="px-6 py-3.5">
                <span>$2,000</span>
              </td>
              <td className="px-6 py-3.5">
                <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 06</span>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-end whitespace-nowrap">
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
  )
}

export default BestSalesMan
