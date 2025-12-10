import BreadCrumb from '@/components/shared/BreadCrumb'
import PaginationCenter from '@/components/shared/PaginationCenter'

const Pagination = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Pagination" items={['Components', 'Pagination']} />
      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
            {/* <!-- Circular --> */}
            <div className="white-box">
              <h4 className="bb-dashed-n40">Circular</h4>
              <div className="flex flex-col gap-6">
                <PaginationCenter />
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700 dark:hover:text-neutral-20 border-neutral-50 dark:border-neutral-200" activeButtonClass="bg-transparent dark:border-neutral-0 border-neutral-900 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700  dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-40 dark:bg-neutral-903 dark:border-neutral-0 border-neutral-40 dark:border-neutral-903 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700 dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-903 dark:border-neutral-0 border-neutral-50 dark:border-neutral-903 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700 !border-none dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-0 border-neutral-50 dark:border-neutral-800 text-neutral-900 dark:text-neutral-20" />
              </div>
            </div>
            <div className="white-box">
              <h4 className="bb-dashed-n40">Colors</h4>
              <div className="flex flex-col gap-6">
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700 dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-903 dark:border-neutral-0 border-neutral-50 dark:border-neutral-903 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:text-neutral-0 border-primary-300 text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 text-neutral-0" />
                <PaginationCenter buttonClass="hover:bg-secondary-300 hover:border-secondary-300 hover:text-neutral-0 border-secondary-300 text-secondary-300" activeButtonClass="bg-secondary-300 border-secondary-300 text-neutral-0" />
                <PaginationCenter buttonClass="hover:bg-info-300 hover:border-info-300 hover:text-neutral-0 border-info-300 text-info-300" activeButtonClass="bg-info-300 border-info-300 text-neutral-0" />
                <PaginationCenter buttonClass="hover:bg-success-300 hover:border-success-300 hover:text-neutral-0 border-success-300 text-success-300" activeButtonClass="bg-success-300 border-success-300 text-neutral-0" />
                <PaginationCenter buttonClass="hover:bg-warning-300 hover:border-warning-300 hover:text-neutral-0 border-warning-300 text-warning-300" activeButtonClass="bg-warning-300 border-warning-300 text-neutral-0" />
                <PaginationCenter buttonClass="hover:bg-error-300 hover:border-error-300 hover:text-neutral-0 border-error-300 text-error-300" activeButtonClass="bg-error-300 border-error-300 text-neutral-0" />
                <PaginationCenter />
                <PaginationCenter buttonClass="hover:bg-primary-300/10 hover:border-primary-300 border-primary-300 !text-primary-300 hover:text-primary-300" activeButtonClass="bg-primary-300/10 border-primary-300 " />
                <PaginationCenter buttonClass="hover:bg-secondary-300/10 hover:border-secondary-300 border-secondary-300 !text-secondary-300 hover:text-secondary-300" activeButtonClass="bg-secondary-300/10 border-secondary-300 " />
                <PaginationCenter buttonClass="hover:bg-info-300/10 hover:border-info-300 border-info-300 !text-info-300 hover:text-info-300" activeButtonClass="bg-info-300/10 border-info-300/10 " />
                <PaginationCenter buttonClass="hover:bg-success-300/10 hover:border-success-300 border-success-300 !text-success-300 hover:text-success-300" activeButtonClass="bg-success-300/10 border-success-300 " />
                <PaginationCenter buttonClass="hover:bg-warning-300/10 hover:border-warning-300 border-warning-300 !text-warning-300 hover:text-warning-300" activeButtonClass="bg-warning-300/10 border-warning-300 " />
                <PaginationCenter buttonClass="hover:bg-error-300/10 hover:border-error-300 border-error-300 !text-error-300 hover:text-error-300" activeButtonClass="bg-error-300/10 border-error-300/10 " />
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700 !border-none dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-0 border-neutral-50 dark:border-neutral-800 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="hover:bg-primary-300/10 !border-none !text-primary-300 hover:text-primary-300" activeButtonClass="bg-primary-300/10 border-primary-300 " />
                <PaginationCenter buttonClass="hover:bg-secondary-300/10 !border-none !text-secondary-300 hover:text-secondary-300" activeButtonClass="bg-secondary-300/10 border-secondary-300 " />
                <PaginationCenter buttonClass="hover:bg-info-300/10 !border-none !text-info-300 hover:text-info-300" activeButtonClass="bg-info-300/10 border-info-300/10 " />
                <PaginationCenter buttonClass="hover:bg-success-300/10 !border-none !text-success-300 hover:text-success-300" activeButtonClass="bg-success-300/10 border-success-300 " />
                <PaginationCenter buttonClass="hover:bg-warning-300/10 !border-none !text-warning-300 hover:text-warning-300" activeButtonClass="bg-warning-300/10 border-warning-300 " />
                <PaginationCenter buttonClass="hover:bg-error-300/10 !border-none !text-error-300 hover:text-error-300" activeButtonClass="bg-error-300/10 border-error-300/10 " />
                <PaginationCenter buttonClass="hover:bg-transparent hover:text-neutral-700 !border-none dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-0 border-neutral-50 dark:border-neutral-800 text-neutral-900 dark:text-neutral-20" />
              </div>
            </div>
          </div>
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
            {/* <!-- Circular --> */}
            <div className="white-box">
              <h4 className="bb-dashed-n40">Rounded</h4>
              <div className="flex flex-col gap-6">
                <PaginationCenter buttonClass="rounded-lg" />
                <PaginationCenter buttonClass="rounded-lg hover:bg-transparent hover:text-neutral-700 dark:hover:text-neutral-20 border-neutral-50 dark:border-neutral-200" activeButtonClass="bg-transparent dark:border-neutral-0 border-neutral-900 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="rounded-lg hover:bg-transparent hover:text-neutral-700  dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-40 dark:bg-neutral-903 dark:border-neutral-0 border-neutral-40 dark:border-neutral-903 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="rounded-lg hover:bg-transparent hover:text-neutral-700 dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-903 dark:border-neutral-0 border-neutral-50 dark:border-neutral-903 text-neutral-900 dark:text-neutral-20" />
                <PaginationCenter buttonClass="rounded-lg hover:bg-transparent hover:text-neutral-700 !border-none dark:hover:text-neutral-20 border-neutral-30 dark:border-neutral-200" activeButtonClass="bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-0 border-neutral-50 dark:border-neutral-800 text-neutral-900 dark:text-neutral-20" />
              </div>
            </div>
            <div className="white-box">
              <h4 className="bb-dashed-n40">Sizes</h4>
              <div className="flex flex-col gap-6">
                <PaginationCenter buttonClass="size-8" />
                <PaginationCenter />
                <PaginationCenter buttonClass="size-12" />
              </div>
            </div>
            <div className="white-box">
              <h4 className="bb-dashed-n40">Ranges</h4>
              <div className="flex flex-col gap-6">
                {/* <!-- Regular --> */}
                <div className="flex items-center justify-center gap-3">
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">
                    <i className="las la-angle-left text-xl"></i>
                  </button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">1</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">6</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">8</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">
                    <i className="las la-angle-right text-xl"></i>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">
                    <i className="las la-angle-left text-xl"></i>
                  </button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">1</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">5</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">6</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">7</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">8</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">
                    <i className="las la-angle-right text-xl"></i>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">
                    <i className="las la-angle-left text-xl"></i>
                  </button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">1</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">4</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">6</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">7</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">16</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">...</button>
                  <button className="btn-default-icon-outlined size-10 hover:bg-neutral-900 hover:text-neutral-0">
                    <i className="las la-angle-right text-xl"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* <!-- Buttons --> */}
            <div className="white-box">
              <h4 className="bb-dashed-n40">Buttons</h4>
              <div className="flex flex-col gap-6">
                {/* <!-- Regular --> */}
                <PaginationCenter nextPrevBtns={false} />
                <PaginationCenter />
              </div>
            </div>
            {/* <!-- Buttons --> */}
            <div className="white-box">
              <h4 className="bb-dashed-n40">Tables</h4>
              <div className="flex flex-col gap-6">
                {/* <!-- Regular --> */}
                <div className="flex justify-between gap-5">
                  <div className="flex gap-4 items-center">
                    <p>Rows per page :</p>
                    <select name="rows" id="rows" className="dark:bg-neutral-904">
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-4">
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
      </section>
    </div>
  )
}

export default Pagination
