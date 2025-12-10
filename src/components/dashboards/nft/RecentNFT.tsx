import CustomSelect from '@/components/shared/CustomSelect'

const RecentNFT = () => {
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 bb-dashed-n30">
        <h4>Recent NFTs</h4>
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
              <th className="px-6 py-3 lg:py-5">Collection</th>
              <th className="px-6 py-3 lg:py-5">Volume</th>
              <th className="px-6 py-3 lg:py-5">24h %</th>
              <th className="px-6 py-3 lg:py-5">Creators</th>
              <th className="px-6 py-3 lg:py-5">Items</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-1.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">Moonbirds</p>
                    <span className="text-xs">Artworks</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/btc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">24,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-2.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">Doodles</p>
                    <span className="text-xs">Games</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/ltc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">16,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-down-alt text-error-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-3.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">NFArcade Pass</p>
                    <span className="text-xs">Photography</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/eth.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">14,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-down-alt text-error-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-4.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">Block Explorer</p>
                    <span className="text-xs">Artworks</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/bnb.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">24,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-down-alt text-error-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-5.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">Moonbirds</p>
                    <span className="text-xs">Artworks</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/usdt.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">24,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-6.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">Moonbirds</p>
                    <span className="text-xs">Artworks</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/usdc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">5,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
            </tr>
            <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <img src="/images/collection-icon/item-6.png" width="32" className="rounded-full shrink-0" alt="" />
                  <div>
                    <p className="m-text font-medium mb-1">Moonbirds</p>
                    <span className="text-xs">Artworks</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <img src="/images/dgc.png" width="24" className="rounded-full" alt="" />
                  <span className="m-text font-medium">4,525.25</span>
                </div>
              </td>
              <td className="px-6 py-3 flex items-center gap-2">
                <i className="las la-level-up-alt text-primary-300 text-xl"></i>
                79.54
              </td>
              <td className="px-6 py-3">154k</td>
              <td className="px-6 py-3">396k</td>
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

export default RecentNFT
