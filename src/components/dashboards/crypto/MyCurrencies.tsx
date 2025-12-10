import CustomSelect from '@/components/shared/CustomSelect'

const MyCurrencies = () => {
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 bb-dashed-n30">
        <h4>My Currencies</h4>
        <div className="flex items-center gap-3">
          <span>Sort By : </span>
          <CustomSelect
            options={[
              { value: 'day', label: 'Last 15 Days' },
              { value: 'week', label: 'Last 1 Month' },
              { value: 'year', label: 'Last 6 Month' }
            ]}
          />
        </div>
      </div>
      <div className="checkboxes-container overflow-x-auto">
        <table className="w-full whitespace-nowrap">
          <thead className="text-left">
            <tr className="bg-neutral-20 dark:bg-neutral-903">
              <th className="px-6 py-3 lg:py-5">Coin Name</th>
              <th className="px-6 py-3 lg:py-5">Price</th>
              <th className="px-6 py-3 lg:py-5">24h Change</th>
              <th className="px-6 py-3 lg:py-5">Total Balance</th>
              <th className="px-6 py-3 lg:py-5">Total Coin</th>
              <th className="px-6 py-3 lg:py-5">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3 lg:py-5">
                <div className="flex items-center gap-2">
                  <img src="/images/btc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">Bitcoin</span>
                </div>
              </td>
              <td className="px-6 py-3 lg:py-5">$854.08</td>
              <td className="px-6 py-3 lg:py-5 flex items-center gap-2">
                <i className="las la-level-down-alt text-error-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3 lg:py-5">$91.83</td>
              <td className="px-6 py-3 lg:py-5">11.93</td>
              <td className="px-6 py-3 lg:py-5">
                <a href="#" className="py-2 px-5 rounded-3xl s-text font-semibold text-primary-300 border border-primary-300">
                  Trade
                </a>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3 lg:py-5">
                <div className="flex items-center gap-2">
                  <img src="/images/ltc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">Litcoin</span>
                </div>
              </td>
              <td className="px-6 py-3 lg:py-5">$854.08</td>
              <td className="px-6 py-3 lg:py-5 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3 lg:py-5">$91.83</td>
              <td className="px-6 py-3 lg:py-5">11.93</td>
              <td className="px-6 py-3 lg:py-5">
                <a href="#" className="py-2 px-5 rounded-3xl s-text font-semibold text-primary-300 border border-primary-300">
                  Trade
                </a>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3 lg:py-5">
                <div className="flex items-center gap-2">
                  <img src="/images/eth.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">Ethereum</span>
                </div>
              </td>
              <td className="px-6 py-3 lg:py-5">$854.08</td>
              <td className="px-6 py-3 lg:py-5 flex items-center gap-2">
                <i className="las la-level-down-alt text-error-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3 lg:py-5">$91.83</td>
              <td className="px-6 py-3 lg:py-5">11.93</td>
              <td className="px-6 py-3 lg:py-5">
                <a href="#" className="py-2 px-5 rounded-3xl s-text font-semibold text-primary-300 border border-primary-300">
                  Trade
                </a>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3 lg:py-5">
                <div className="flex items-center gap-2">
                  <img src="/images/bnb.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">Binance</span>
                </div>
              </td>
              <td className="px-6 py-3 lg:py-5">$854.08</td>
              <td className="px-6 py-3 lg:py-5 flex items-center gap-2">
                <i className="las la-level-down-alt text-error-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3 lg:py-5">$91.83</td>
              <td className="px-6 py-3 lg:py-5">11.93</td>
              <td className="px-6 py-3 lg:py-5">
                <a href="#" className="py-2 px-5 rounded-3xl s-text font-semibold text-primary-300 border border-primary-300">
                  Trade
                </a>
              </td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3 lg:py-5">
                <div className="flex items-center gap-2">
                  <img src="/images/usdt.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">Tether</span>
                </div>
              </td>
              <td className="px-6 py-3 lg:py-5">$854.08</td>
              <td className="px-6 py-3 lg:py-5 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3 lg:py-5">$91.83</td>
              <td className="px-6 py-3 lg:py-5">11.93</td>
              <td className="px-6 py-3 lg:py-5">
                <a href="#" className="py-2 px-5 rounded-3xl s-text font-semibold text-primary-300 border border-primary-300">
                  Trade
                </a>
              </td>
            </tr>

            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3 lg:py-5">
                <div className="flex items-center gap-2">
                  <img src="/images/dgc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">Dogecoin</span>
                </div>
              </td>
              <td className="px-6 py-3 lg:py-5">$854.08</td>
              <td className="px-6 py-3 lg:py-5 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3 lg:py-5">$91.83</td>
              <td className="px-6 py-3 lg:py-5">11.93</td>
              <td className="px-6 py-3 lg:py-5">
                <a href="#" className="py-2 px-5 rounded-3xl s-text font-semibold text-primary-300 border border-primary-300">
                  Trade
                </a>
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

export default MyCurrencies
