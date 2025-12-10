const About = () => {
  return (
    <section className="text-neutral-700 dark:text-neutral-20 bg-neutral-0 dark:bg-neutral-904 py-14 lg:py-28 overflow-x-hidden">
      <div className="container grid grid-cols-12 gap-5 xxl:gap-6">
        <div className="col-span-12 lg:col-span-5 xl:col-span-6">
          <h5 className="text-secondary-300 mb-4">About Us</h5>
          <h2 className="mb-4 lg:mb-6">What is DashHub?</h2>
          <p className="mb-10 lg:mb-14">Welcome to DashHub – Your Comprehensive Client and Admin Dashboard Solution! DashHub is designed to streamline your workflow, enhance collaboration</p>
          <div className="flex flex-col gap-5 xl:gap-8 mb-6 xl:mb-10 pb-6 xl:pb-10 border-b border-dashed border-primary-100">
            <div className="flex items-start gap-4 xxl:gap-6">
              <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-primary-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
                <i className="las la-file-invoice-dollar text-primary-300 text-4xl"></i>
              </span>
              <div>
                <h5 className="mb-3">Project Overview</h5>
                <p className="m-text">Gain a bird's eye view of ongoing projects, including milestones, deadlines, and key deliverables.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 xxl:gap-6">
              <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-secondary-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
                <i className="las la-file-pdf text-secondary-300 text-4xl"></i>
              </span>
              <div>
                <h5 className="mb-3">File Sharing</h5>
                <p className="m-text">Share documents, images, and other files securely within the platform, ensuring everyone has access.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 xxl:gap-6">
              <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-warning-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
                <i className="las la-chart-pie text-warning-300 text-4xl"></i>
              </span>
              <div>
                <h5 className="mb-3">Analytics and Reports</h5>
                <p className="m-text">Access detailed analytics and performance reports to monitor project progress, identify trends.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-6">
            <a href="#" className="btn-primary">
              Read More
            </a>
            <div className="flex items-center gap-5">
              <img src="/images/avatar/avatar-1.png" className="size-12" alt="" />
              <div>
                <p className="mb-1">Arlene McCoy</p>
                <p className="s-text">CEO Of Company</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 xl:col-span-6 grid grid-cols-2 gap-4 xxl:gap-6 items-start ltr:min-[1300px]:translate-x-8 ltr:xxl:translate-x-10 ltr:xxxl:translate-x-24 rtl:min-[1300px]:-translate-x-8 rtl:xxl:-translate-x-10 rtl:xxxl:-translate-x-24 relative">
          <img src="/images/about-bg-1.png" className="absolute bottom-24 left-[40%]" alt="" />
          <div className="col-span-2 sm:col-span-1 grid grid-cols-2 gap-4 xxl:gap-6 relative z-[2]">
            <div className="col-span-1 bg-success-300 p-6 rounded-xl text-neutral-0 text-center">
              <h2>10+</h2>
              <p className="m-text text-neutral-0">Years of experience</p>
            </div>
            <div className="col-span-1 p-6 rounded-xl text-center bg-neutral-904 dark:bg-neutral-0 text-neutral-20">
              <h2 className="dark:text-neutral-700">1.2k</h2>
              <p className="m-text dark:!text-neutral-700 text-neutral-20">Happy Customers</p>
            </div>
            <div className="col-span-2">
              <img src="/images/about-1.png" className="rounded-xl w-full" alt="" />
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1 relative z-[2]">
            <img src="/images/about-2.png" className="rounded-xl w-full" alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
