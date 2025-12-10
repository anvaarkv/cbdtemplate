const Statistics = () => {
  return (
    <div className="col-span-12 lg:col-span-8 gap-4 lg:gap-6 grid grid-cols-2">
      <div className="col-span-2 md:col-span-1 white-box flex justify-between items-start gap-6">
        <div>
          <p className="m-text mb-4">Product Sold</p>
          <h3 className="mb-4">17.5k</h3>
          <p className="flex items-center gap-3">
            <span className="text-warning-300 flex items-center gap-1">
              {' '}
              <i className="las la-arrows-alt-v"></i> 55.6%
            </span>
            <span>Since last month</span>
          </p>
        </div>
        <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
          <i className="las la-shopping-bag text-3xl"></i>
        </span>
      </div>
      <div className="col-span-2 md:col-span-1 white-box flex justify-between items-start gap-6">
        <div>
          <p className="m-text mb-4">Total Balance</p>
          <h3 className="mb-4">$921.12</h3>
          <p className="flex items-center gap-3">
            <span className="text-primary-300 flex items-center gap-1">
              {' '}
              <i className="las la-arrows-up"></i> 55.6%
            </span>
            <span>Since last month</span>
          </p>
        </div>
        <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
          <i className="las la-wallet text-3xl"></i>
        </span>
      </div>
      <div className="col-span-2 md:col-span-1 white-box flex justify-between items-start gap-6">
        <div>
          <p className="m-text mb-4">Sales Profit</p>
          <h3 className="mb-4">$33.51</h3>
          <p className="flex items-center gap-3">
            <span className="text-primary-300 flex items-center gap-1">
              {' '}
              <i className="las la-arrows-alt-v"></i> 66.6%
            </span>
            <span>Since last month</span>
          </p>
        </div>
        <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
          <i className="las la-coins text-3xl"></i>
        </span>
      </div>
      <div className="col-span-2 md:col-span-1 white-box flex justify-between items-start gap-6">
        <div>
          <p className="m-text mb-4">Product Refund</p>
          <h3 className="mb-4">9.6k</h3>
          <p className="flex items-center gap-3">
            <span className="text-error-300 flex items-center gap-1">
              {' '}
              <i className="las la-arrow-down"></i> 55.6%
            </span>
            <span>Since last month</span>
          </p>
        </div>
        <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
          <i className="las la-shopping-basket text-3xl"></i>
        </span>
      </div>
    </div>
  )
}

export default Statistics
