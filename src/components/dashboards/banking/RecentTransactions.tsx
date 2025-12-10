const RecentTransactions = () => {
  return (
    <div className="col-span-12 xl:col-span-7 xxl:col-span-8">
      <div className="white-box">
        <div className="bb-dashed-n30 flex flex-col gap-4 justify-center sm:justify-between sm:flex-row items-center">
          <h4>Recent Transitions</h4>
          <div className="flex items-center gap-3">
            <span>Sort By : </span>
            <select name="sort" className="nc-select n20">
              <option value="day">Last 15 Days</option>
              <option value="week">Last 1 Month</option>
              <option value="year">Last 6 Month</option>
            </select>
          </div>
        </div>
        <div className="checkboxes-container overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="text-left">
              <tr className="bg-neutral-20 dark:bg-neutral-903">
                <th className="px-6 py-3.5 duration-300">Description</th>
                <th className="px-6 py-3.5 duration-300">Date</th>
                <th className="px-6 py-3.5 duration-300">Amount</th>
                <th className="px-6 py-3.5 duration-300">Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src="/images/users/user-s-1.png" className="rounded-full" width="40" alt="" />
                      <div className="size-4 absolute -right-1 -bottom-1 border border-neutral-0 dark:border-neutral-500 rounded-full bg-error-300"></div>
                    </div>
                    <div>
                      <p className="m-text font-medium mb-1">Payment for</p>
                      <span className="text-xs">Floyd Miles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="m-text font-medium mb-1">29 Jun 2024</p>
                    <span className="text-xs">7:01 AM</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span>$2,000</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="py-2 px-5 rounded-3xl text-xs text-primary-300 bg-primary-50 border border-neutral-30 dark:border-neutral-500">Completed</span>
                </td>
                <td></td>
              </tr>
              <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src="/images/users/user-s-2.png" className="rounded-full" width="40" alt="" />
                      <div className="size-4 absolute -right-1 -bottom-1 border border-neutral-0 dark:border-neutral-500 rounded-full bg-primary-300"></div>
                    </div>
                    <div>
                      <p className="m-text font-medium mb-1">Receive money from</p>
                      <span className="text-xs">Floyd Miles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="m-text font-medium mb-1">29 Jun 2024</p>
                    <span className="text-xs">7:01 AM</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span>$2,000</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="py-2 px-5 rounded-3xl text-xs text-primary-300 bg-primary-50 border border-neutral-30 dark:border-neutral-500">Completed</span>
                </td>
                <td></td>
              </tr>
              <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src="/images/users/user-s-3.png" className="rounded-full" width="40" alt="" />
                      <div className="size-4 absolute -right-1 -bottom-1 border border-neutral-0 dark:border-neutral-500 rounded-full bg-error-300"></div>
                    </div>
                    <div>
                      <p className="m-text font-medium mb-1">Payment for</p>
                      <span className="text-xs">Floyd Miles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="m-text font-medium mb-1">29 Jun 2024</p>
                    <span className="text-xs">7:01 AM</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span>$2,000</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="py-2 px-5 rounded-3xl text-xs text-primary-300 bg-primary-50 border border-neutral-30 dark:border-neutral-500">Completed</span>
                </td>
                <td></td>
              </tr>
              <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src="/images/users/user-s-4.png" className="rounded-full" width="40" alt="" />
                      <div className="size-4 absolute -right-1 -bottom-1 border border-neutral-0 dark:border-neutral-500 rounded-full bg-primary-300"></div>
                    </div>
                    <div>
                      <p className="m-text font-medium mb-1">Receive money from</p>
                      <span className="text-xs">Floyd Miles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="m-text font-medium mb-1">29 Jun 2024</p>
                    <span className="text-xs">7:01 AM</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span>$2,000</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="py-2 px-5 rounded-3xl text-xs text-warning-300 bg-warning-300/20 border border-neutral-30 dark:border-neutral-500">In Progress</span>
                </td>
                <td></td>
              </tr>
              <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src="/images/users/user-s-5.png" className="rounded-full" width="40" alt="" />
                      <div className="size-4 absolute -right-1 -bottom-1 border border-neutral-0 dark:border-neutral-500 rounded-full bg-error-300"></div>
                    </div>
                    <div>
                      <p className="m-text font-medium mb-1">Payment for</p>
                      <span className="text-xs">Floyd Miles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="m-text font-medium mb-1">29 Jun 2024</p>
                    <span className="text-xs">7:01 AM</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span>$2,000</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="py-2 px-5 rounded-3xl text-xs text-error-300 bg-error-300/20 border border-neutral-30 dark:border-neutral-500">Failed</span>
                </td>
                <td></td>
              </tr>
              <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src="/images/users/user-s-2.png" className="rounded-full" width="40" alt="" />
                      <div className="size-4 absolute -right-1 -bottom-1 border border-neutral-0 dark:border-neutral-500 rounded-full bg-error-300"></div>
                    </div>
                    <div>
                      <p className="m-text font-medium mb-1">Receive money from</p>
                      <span className="text-xs">Floyd Miles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="m-text font-medium mb-1">29 Jun 2024</p>
                    <span className="text-xs">7:01 AM</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span>$2,000</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="py-2 px-5 rounded-3xl text-xs text-error-300 bg-error-300/20 border border-neutral-30 dark:border-neutral-500">Failed</span>
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>
          <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
            <label htmlFor="switch" className="switch flex">
              <input x-model="dense" id="switch" type="checkbox" />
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

export default RecentTransactions
