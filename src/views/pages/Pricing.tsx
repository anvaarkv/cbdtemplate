import BreadCrumb from '@/components/shared/BreadCrumb'
import { useState } from 'react'

const Pricing = () => {
  const [yearly, setYearly] = useState(false)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Choose Your Subscription" items={['Pages', 'Pricing']} />

      <section className="text-neutral-700 dark:text-neutral-20 bg-neutral-0 dark:bg-neutral-904 py-14 lg:py-28">
        <div className="container">
          <div className="max-w-xl mx-auto text-center mb-10 lg:mb-[60px] relative z-[3]">
            <h5 className="text-secondary-300 mb-4">Pricing Plans</h5>
            <h2 className="mb-6 lg:mb-10 leading-tight">Flexible Plans to Match Your Growth</h2>
            <div className="flex justify-center gap-5">
              <p className="m-text font-medium">Monthly</p>
              <label htmlFor="switch14" className="switch flex justify-center">
                <input id="switch14" onChange={(e) => setYearly(e.target.checked)} type="checkbox" />
                <span className="inner primary"></span>
              </label>
              <p className="m-text font-medium">
                Yearly <span className="text-secondary-300">(Save 30%)</span>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            <div className="col-span-12 md:col-span-6 xl:col-span-4 shadow-custom-1 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 p-4 sm:p-6 xl:p-10">
              <div className="text-center mb-6 pb-6 lg:pb-10 lg:mb-10 border-b border-dashed border-neutral-30 dark:border-neutral-500">
                <h5 className="text-primary-300 mb-4">Silver Plan</h5>
                <h2 className="display-4 mb-4">{yearly ? '$199.00' : '$29.00'}</h2>
                <p className="l-text mb-6">Per Month</p>
                <p className="m-text">We offer a variety of pricing plans to meet the needs of businesses of all sizes.</p>
              </div>
              <ul className="px-4 xl:px-8 flex flex-col gap-3 mb-6 lg:mb-8">
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">3 Prototypes</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">3 Boards</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Up To 5 Team Members</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Advanced Security</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Issue Escalation</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Issue Development license</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Permissions &amp; workflows</span>
                  </span>
                </li>
              </ul>
              <a href="#" className="btn-primary w-full">
                Choose Plan
              </a>
            </div>
            <div className="col-span-12 md:col-span-6 xl:col-span-4 shadow-custom-1 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 p-4 sm:p-6 xl:p-10 relative overflow-hidden">
              <div className="bg-warning-300 w-full py-1 absolute z-[1] top-5 min-[450px]:top-8 right-0 min-[480px]:-right-6 sm:-right-20 md:right-0 sm:top-12 text-center rotate-45 translate-x-36">
                <span className="text-xs text-neutral-700 font-semibold">Popular Plan</span>
              </div>
              <div className="text-center mb-6 pb-6 lg:pb-10 lg:mb-10 border-b border-dashed border-neutral-30 dark:border-neutral-500">
                <h5 className="text-primary-300 mb-4">Gold Plan</h5>
                <h2 className="display-4 mb-4">{yearly ? '$459.00' : '$59.00'}</h2>
                <p className="l-text mb-6">Per Month</p>
                <p className="m-text">We offer a variety of pricing plans to meet the needs of businesses of all sizes.</p>
              </div>
              <ul className="px-4 xl:px-8 flex flex-col gap-3 mb-6 lg:mb-8">
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">3 Prototypes</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">3 Boards</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Up To 5 Team Members</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Advanced Security</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Issue Escalation</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Issue Development license</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-times text-xl text-error-300"></i> <span className="m-text">Permissions &amp; workflows</span>
                  </span>
                </li>
              </ul>
              <a href="#" className="btn-primary w-full">
                Choose Plan
              </a>
            </div>
            <div className="col-span-12 md:col-span-6 xl:col-span-4 shadow-custom-1 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 p-4 sm:p-6 xl:p-10">
              <div className="text-center mb-6 pb-6 lg:pb-10 lg:mb-10 border-b border-dashed border-neutral-30 dark:border-neutral-500">
                <h5 className="text-primary-300 mb-4">Diamond Plan</h5>
                <h2 className="display-4 mb-4">{yearly ? '$999.00' : '$99.00'}</h2>
                <p className="l-text mb-6">Per Month</p>
                <p className="m-text">We offer a variety of pricing plans to meet the needs of businesses of all sizes.</p>
              </div>
              <ul className="px-4 xl:px-8 flex flex-col gap-3 mb-6 lg:mb-8">
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">3 Prototypes</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">3 Boards</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Up To 5 Team Members</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Advanced Security</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Issue Escalation</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Issue Development license</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-3">
                    <i className="las la-check text-xl text-primary-300"></i> <span className="m-text">Permissions &amp; workflows</span>
                  </span>
                </li>
              </ul>
              <a href="#" className="btn-primary w-full">
                Choose Plan
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Pricing
