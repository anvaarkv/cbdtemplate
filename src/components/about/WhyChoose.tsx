const WhyChoose = () => {
  return (
    <section className="relative overflow-hidden bg-neutral-20 py-16 dark:bg-neutral-903 dark:text-neutral-10 xl:py-[115px] after:absolute after:w-full after:h-64 after:bottom-0 after:left-0 after:bg-neutral-0 after:dark:bg-neutral-904">
      <div className="size-32 md:size-44 xl:size-[574px] rounded-full opacity-[0.2] blur-[80px] md:blur-[100px] xl:blur-[300px] bg-error-300 absolute bottom-0 left-0"></div>
      <div className="size-32 md:size-44 xl:size-[574px] rounded-full opacity-[0.15] blur-[80px] md:blur-[100px] xl:blur-[300px] bg-error-300 absolute top-0 ltr:right-0 rtl:left-0"></div>
      <img src="/images/why-choose-el-1.png" className="absolute top-20 max-lg:hidden left-12 xxl:left-16" alt="" />
      <img src="/images/why-choose-el-2.png" className="absolute top-1/2 -translate-y-[60%] right-12 xxl:right-16" alt="" />
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-10 lg:mb-[60px] relative z-[3]">
          <h5 className="text-secondary-300 mb-4">Why Choose Us</h5>
          <h2 className="mb-3 lg:mb-6 leading-tight">The Best Creative Agency Side Is DashHub</h2>
          <p>With intuitive interfaces and powerful features, DashHub empowers you to manage projects, track progress</p>
        </div>
        <div className="grid grid-cols-12 gap-4 lg:gap-6 justify-center relative z-[4]">
          <img src="/images/why-choose-el-3.png" className="absolute -bottom-[15%] -right-10 z-[2]" alt="" />
          <div className="col-span-12 md:col-span-6 lg:col-span-4 p-3 sm:p-4 md:p-6 xl:px-8 xl:py-10 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
            <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-primary-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
              <i className="las la-file-invoice-dollar text-primary-300 text-4xl"></i>
            </span>
            <h4 className="mt-6 lg:mt-8 mb-4">Enhanced Productivity</h4>
            <p className="mb-6">Streamline processes, automate repetitive tasks, and centralize communication to boost productivity across your organization.</p>
            <div className="w-12 h-px bg-neutral-100"></div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 p-3 sm:p-4 md:p-6 xl:px-8 xl:py-10 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
            <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-secondary-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
              <i className="las la-file-invoice-dollar text-secondary-300 text-4xl"></i>
            </span>
            <h4 className="mt-6 lg:mt-8 mb-4">Enhanced Productivity</h4>
            <p className="mb-6">Streamline processes, automate repetitive tasks, and centralize communication to boost productivity across your organization.</p>
            <div className="w-12 h-px bg-neutral-100"></div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 p-3 relative z-[3] sm:p-4 md:p-6 xl:px-8 xl:py-10 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
            <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-warning-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
              <i className="las la-file-invoice-dollar text-warning-300 text-4xl"></i>
            </span>
            <h4 className="mt-6 lg:mt-8 mb-4">Enhanced Productivity</h4>
            <p className="mb-6">Streamline processes, automate repetitive tasks, and centralize communication to boost productivity across your organization.</p>
            <div className="w-12 h-px bg-neutral-100"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
