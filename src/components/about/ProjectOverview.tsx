import { useState } from 'react'
import ModalVideo from 'react-modal-video'
import 'react-modal-video/css/modal-video.css'
import ProgressBar from '../shared/ProgressBar'
const metrics = [
  { title: 'Total Profit', value: '$8,374(20.%)', bgColor: 'bg-success-300', width: 'w-[20%]' },
  { title: 'Total Income', value: '$8,374(80.%)', bgColor: 'bg-secondary-300', width: 'w-[80%]' },
  { title: 'Total Expenses', value: '$8,374(80.%)', bgColor: 'bg-warning-300', width: 'w-[66%]' }
]
const ProjectOverview = () => {
  const [open, setOpen] = useState(false)
  return (
    <section className="relative overflow-hidden bg-neutral-20 py-16 dark:bg-neutral-903 dark:text-neutral-10 xl:py-[115px]">
      <div className="absolute right-0 top-0 h-[574px] w-[574px] rounded-full bg-error-300 opacity-[0.15] blur-[300px]"></div>
      <img src="/images/why-choose-el-1.png" className="absolute max-lg:hidden top-1/2 -translate-y-1/2 ltr:left-32 ltr:xxl:left-48 rtl:right-32 rtl:xxl:right-48" alt="" />
      <div className="container">
        <div className="grid grid-cols-12 gap-6 relative z-[4]">
          <img src="/images/project-overview-el-1.png" className="absolute ltr:-left-10 rtl:-right-10 -top-10" alt="" />
          <div className="col-span-12 md:col-span-6 lg:col-span-5 relative">
            <img src="/images/project-overview-1.png" className="rounded-xl max-w-[350px] mx-auto" alt="" />
            <div className="absolute bottom-0 right-0 size-60 lg:size-80">
              <img src="/images/project-overview-1.png" className="rounded-full size-60 lg:size-80 border-[3px] border-neutral-0 dark:border-neutral-904" alt="" />
              <button onClick={() => setOpen(true)} className="size-12 glightbox2 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-300 text-neutral-0 flex justify-center items-center">
                <i className="las la-play text-3xl"></i>
              </button>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <h5 className="text-secondary-300 mb-4">Project Overview</h5>
            <h2 className="mb-3 lg:mb-6 leading-tight">Discover Our Company's Vision and Commitment</h2>
            <p className="mb-10 lg:mb-[60px]">We believe in fostering trust and transparency in all our interactions. From transparent pricing and clear communication to ethical business practices</p>
            <div className="flex flex-col gap-4 lg:gap-6 border-b border-dashed border-primary-75 pb-6 mb-6 lg:pb-10 lg:mb-10">
              {metrics.map((metric, index) => (
                <ProgressBar key={index} {...metric} />
              ))}
            </div>
            <a href="#" className="btn-primary">
              Read More
            </a>
          </div>
        </div>
      </div>
      <div className="pt-14 lg:pt-28 container grid grid-cols-12 gap-4 lg:gap-6">
        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 p-3 relative z-[3] sm:p-4 md:p-6 xl:p-8 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
          <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-primary-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
            <i className="las la-project-diagram text-primary-300 text-4xl"></i>
          </span>
          <h2 className="mt-6 display-4 lg:mt-8 mb-4">27.6k</h2>
          <p className="l-text">Completed Projects</p>
        </div>
        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 p-3 relative z-[3] sm:p-4 md:p-6 xl:p-8 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
          <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-secondary-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
            <i className="las la-user-friends text-secondary-300 text-4xl"></i>
          </span>
          <h2 className="mt-6 display-4 lg:mt-8 mb-4">99.3k</h2>
          <p className="l-text">Happy Customers</p>
        </div>
        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 p-3 relative z-[3] sm:p-4 md:p-6 xl:p-8 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
          <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-warning-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
            <i className="las la-users text-warning-300 text-4xl"></i>
          </span>
          <h2 className="mt-6 display-4 lg:mt-8 mb-4">500+</h2>
          <p className="l-text">Team Member</p>
        </div>
        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 p-3 relative z-[3] sm:p-4 md:p-6 xl:p-8 rounded-xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-center flex flex-col items-center">
          <span className="inline-flex justify-center shrink-0 items-center size-16 rounded-full bg-error-50 dark:bg-neutral-903 border border-neutral-20 dark:border-neutral-500">
            <i className="las la-trophy text-error-300 text-4xl"></i>
          </span>
          <h2 className="mt-6 display-4 lg:mt-8 mb-4">85+</h2>
          <p className="l-text">Our Awards</p>
        </div>
      </div>
      <ModalVideo isOpen={open} videoId="27hMNWcsa-Y" onClose={() => setOpen(false)} />
    </section>
  )
}

export default ProjectOverview
