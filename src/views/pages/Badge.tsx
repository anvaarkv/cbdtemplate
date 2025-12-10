import BreadCrumb from '@/components/shared/BreadCrumb'

const Badge = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Badge" items={['Pages', 'Badge']} />
      <div className="white-box space-y-4 xl:space-y-6">
        {/* <!-- Basic --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Basic</h4>
          <div className="flex gap-4 lg:gap-6 flex-wrap">
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-primary-300 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-secondary-300 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-info-300 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-success-300 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-warning-300 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-0.5 -right-1.5 text-xs rounded-full size-5 bg-neutral-900 text-neutral-0 flex items-center justify-center font-bold">5</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
          </div>
        </div>

        {/* <!-- Dot Badge --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Dot Badge</h4>
          <div className="flex gap-4 lg:gap-6 flex-wrap items-center">
            <div className="relative">
              <span className="absolute top-0 -right-1.5 rounded-full size-2 bg-primary-300"></span>
              <i className="las la-envelope text-4xl"></i>
            </div>

            <div className="relative size-10 flex items-center justify-center border-2 border-primary-75 bg-primary-50">
              <span className="absolute -top-1 -right-1 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <i className="las la-envelope text-2xl"></i>
            </div>

            <div className="relative rounded size-10 flex items-center justify-center border-2 border-primary-75 bg-primary-50">
              <span className="absolute -top-1 -right-1 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <i className="las la-envelope text-2xl"></i>
            </div>

            <div className="relative rounded-lg size-10 flex items-center justify-center border-2 border-primary-75 bg-primary-50">
              <span className="absolute -top-1 -right-1 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <i className="las la-envelope text-2xl"></i>
            </div>

            <div className="relative rounded-xl size-10 flex items-center justify-center border-2 border-primary-75 bg-primary-50">
              <span className="absolute -top-0.5 -right-0.5 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <i className="las la-envelope text-2xl"></i>
            </div>

            <div className="relative rounded-2xl size-10 flex items-center justify-center border-2 border-primary-75 bg-primary-50">
              <span className="absolute -top-0.5 -right-0.5 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <i className="las la-envelope text-2xl"></i>
            </div>

            <div className="relative rounded-[20px] size-10 flex items-center justify-center border-2 border-primary-75 bg-primary-50">
              <span className="absolute top-0 right-0 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <i className="las la-envelope text-2xl"></i>
            </div>

            <div className="relative rounded-[20px] flex items-center">
              <span className="absolute -top-1 -right-1 rounded-full size-2.5 bg-primary-300 border-2 border-neutral-20 dark:border-neutral-903"></span>
              <span className="l-text">Typography</span>
            </div>
          </div>
        </div>

        {/* <!-- Status --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Status</h4>
          <div className="flex gap-4 lg:gap-6 flex-wrap items-center">
            <div className="relative size-10 rounded-full bg-neutral-50 dark:bg-neutral-400">
              <span className="absolute bottom-0 flex items-center justify-center size-4 right-0 text-neutral-0 bg-secondary-300 rounded-full border border-neutral-0 dark:border-neutral-903">
                <i className="las la-clock text-xs"></i>
              </span>
            </div>
            <div className="relative size-10 rounded-full bg-neutral-50 dark:bg-neutral-400">
              <span className="absolute bottom-0 flex items-center justify-center size-4 right-0 text-neutral-0 bg-warning-300 rounded-full border border-neutral-0 dark:border-neutral-903">
                <i className="las la-plus text-xs"></i>
              </span>
            </div>
            <div className="relative size-10 rounded-full bg-neutral-50 dark:bg-neutral-400">
              <span className="absolute bottom-0 flex items-center justify-center size-4 right-0 text-neutral-0 bg-error-300 rounded-full border border-neutral-0 dark:border-neutral-903">
                <i className="las la-minus text-xs"></i>
              </span>
            </div>

            <div className="relative size-10 rounded-full bg-neutral-50 dark:bg-neutral-400">
              <span className="absolute bottom-0 flex items-center justify-center size-4 right-0 text-neutral-0 bg-info-300 rounded-full border-2 border-neutral-0 dark:border-neutral-903"> </span>
            </div>

            <div className="relative size-10 rounded-full bg-neutral-50 dark:bg-neutral-400">
              <span className="absolute bottom-0 flex items-center justify-center size-4 right-0 text-neutral-0 bg-success-300 rounded-full border-[0.5px] border-neutral-0 dark:border-neutral-903"> </span>
            </div>
          </div>
        </div>

        {/* <!-- Maximum value --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Maximum Value</h4>
          <div className="flex gap-5 lg:gap-8 flex-wrap">
            <div className="relative">
              <span className="absolute -top-1 -right-1.5 text-xs rounded-full size-5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">9</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-1 -right-2 text-xs rounded-full h-5 min-w-max px-1.5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">99</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-1 -right-3 text-xs rounded-full h-5 min-w-max px-1.5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">999</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-1 -right-5 text-xs rounded-full h-5 min-w-max px-1.5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">9999</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-1 -right-7 text-xs rounded-full h-5 min-w-max px-1.5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">99999</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-1 -right-3 text-xs rounded-full h-5 min-w-max px-1.5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">99+</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
            <div className="relative">
              <span className="absolute -top-1 -right-5 text-xs rounded-full h-5 min-w-max px-1.5 bg-error-300 text-neutral-0 flex items-center justify-center font-bold">999+</span>
              <i className="las la-envelope text-4xl"></i>
            </div>
          </div>
        </div>

        {/* <!-- Basic --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Badge Overlap</h4>
          <div className="flex gap-5 lg:gap-8 flex-wrap">
            <div className="relative bg-warning-300 size-10">
              <span className="absolute -top-1 -right-1 text-xs rounded-full size-3 bg-neutral-900 border-2 border-neutral-0 dark:border-neutral-903"></span>
            </div>
            <div className="relative bg-warning-300 size-10 rounded">
              <span className="absolute -top-1 -right-1 text-xs rounded-full size-3 bg-neutral-900 border-2 border-neutral-0 dark:border-neutral-903"></span>
            </div>
            <div className="relative bg-warning-300 size-10 rounded-lg">
              <span className="absolute -top-1 -right-1 text-xs rounded-full size-3 bg-neutral-900 border-2 border-neutral-0 dark:border-neutral-903"></span>
            </div>
            <div className="relative bg-warning-300 size-10 rounded-xl">
              <span className="absolute -top-1 -right-1 text-xs rounded-full size-3 bg-neutral-900 border-2 border-neutral-0 dark:border-neutral-903"></span>
            </div>
            <div className="relative bg-warning-300 size-10 rounded-2xl">
              <span className="absolute -top-0.5 -right-0.5 text-xs rounded-full size-3 bg-neutral-900 border-2 border-neutral-0 dark:border-neutral-903"></span>
            </div>
            <div className="relative bg-warning-300 size-10 rounded-full">
              <span className="absolute top-0 right-0 text-xs rounded-full size-3 bg-neutral-900 border-2 border-neutral-0 dark:border-neutral-903"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Badge
