const NFTStats = () => {
  return (
    <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
      <div className="col-span-12 sm:col-span-6 xxxl:col-span-4">
        <div className="white-box flex justify-between items-start gap-6">
          <div>
            <p className="m-text mb-4 font-medium">Total Revenue</p>
            <h3 className="mb-4">$748,846.55</h3>
            <p className="flex items-center gap-3">
              <span className="text-error-300 flex items-center gap-1">
                {' '}
                <i className="las la-arrow-down"></i> 55.6%
              </span>
              <span>vs. last month</span>
            </p>
          </div>
          <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
            <i className="las la-coins text-3xl"></i>
          </span>
        </div>
      </div>
      <div className="col-span-12 sm:col-span-6 xxxl:col-span-4">
        <div className="white-box flex justify-between items-start gap-6">
          <div>
            <p className="m-text mb-4 font-medium">Estimated</p>
            <h3 className="mb-4">$954,475.54</h3>
            <p className="flex items-center gap-3">
              <span className="text-primary-300 flex items-center gap-1">
                {' '}
                <i className="las la-arrow-up"></i> 15.6%
              </span>
              <span>vs. last month</span>
            </p>
          </div>
          <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
            <i className="las la-wallet text-3xl"></i>
          </span>
        </div>
      </div>
      <div className="col-span-12 sm:col-span-6 xxxl:col-span-4">
        <div className="white-box flex justify-between items-start gap-6">
          <div>
            <p className="m-text mb-4 font-medium">Transactions</p>
            <h3 className="mb-4">$546,354.12</h3>
            <p className="flex items-center gap-3">
              <span className="text-primary-300 flex items-center gap-1">
                {' '}
                <i className="las la-arrow-up"></i> 20.6%
              </span>
              <span>vs. last month</span>
            </p>
          </div>
          <span className="f-center rounded-lg size-12 bg-primary-50 border border-neutral-30 dark:border-neutral-500 text-primary-300">
            <i className="las la-exchange-alt text-3xl"></i>
          </span>
        </div>
      </div>
    </div>
  )
}

export default NFTStats
