import BreadCrumb from '@/components/shared/BreadCrumb'

const ContactUS = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Where to find us" items={['Pages', 'Contact Us']} />

      {/* <!-- Contact Us --> */}
      <div>
        <section className="text-neutral-700 dark:text-neutral-20 bg-neutral-0 dark:bg-neutral-904 py-14 lg:py-28">
          <div className="container">
            <div className="text-center mb-10 lg:mb-[60px]">
              <h5 className="text-secondary-300 mb-4">Contact Us</h5>
              <h2 className="mb-4 lg:mb-6">Let Us Help You</h2>
            </div>
            <div className="grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 md:col-span-6 xl:col-span-4 p-3 sm:p-4 md:p-6 lg:p-8 xxl:p-10 rounded-xl bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:hover:bg-primary-300 dark:border-neutral-500 flex items-start gap-4 lg:gap-6 group hover:bg-primary-300 duration-300">
                <span className="size-14 flex justify-center group-hover:bg-neutral-0 group-hover:text-primary-300 shrink-0 items-center rounded-full bg-primary-300 text-neutral-0">
                  <i className="las la-map-marker text-3xl"></i>
                </span>
                <div className="group-hover:text-neutral-0">
                  <h4 className="mb-3">Main Office</h4>
                  <p className="mb-4 group-hover:text-neutral-0">2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
                  <a href="#" className="text-primary-300 group-hover:text-neutral-0 underline font-semibold">
                    Find Location
                  </a>
                </div>
              </div>
              <div className="col-span-12 md:col-span-6 xl:col-span-4 p-3 sm:p-4 md:p-6 lg:p-8 xxl:p-10 rounded-xl bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:hover:bg-primary-300 dark:border-neutral-500 flex items-start gap-4 lg:gap-6 group hover:bg-primary-300 duration-300">
                <span className="size-14 flex justify-center group-hover:bg-neutral-0 group-hover:text-primary-300 shrink-0 items-center rounded-full bg-primary-300 text-neutral-0">
                  <i className="las la-envelope-open text-3xl"></i>
                </span>
                <div className="group-hover:text-neutral-0">
                  <h4 className="mb-3">Email Address</h4>
                  <p className="mb-4 group-hover:text-neutral-0">infoexample@gmail.com example@gmail.com</p>
                  <a href="#" className="text-primary-300 group-hover:text-neutral-0 underline font-semibold">
                    Get In Touch
                  </a>
                </div>
              </div>
              <div className="col-span-12 md:col-span-6 xl:col-span-4 p-3 sm:p-4 md:p-6 lg:p-8 xxl:p-10 rounded-xl bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:hover:bg-primary-300 dark:border-neutral-500 flex items-start gap-4 lg:gap-6 group hover:bg-primary-300 duration-300">
                <span className="size-14 flex justify-center group-hover:bg-neutral-0 group-hover:text-primary-300 shrink-0 items-center rounded-full bg-primary-300 text-neutral-0">
                  <i className="las la-phone-volume text-3xl"></i>
                </span>
                <div className="group-hover:text-neutral-0">
                  <h4 className="mb-3">Phone Number</h4>
                  <p className="group-hover:text-neutral-0">(406) 555-0120</p>
                  <p className="mb-4 group-hover:text-neutral-0">(505) 555-0125</p>
                  <a href="#" className="text-primary-300 group-hover:text-neutral-0 underline font-semibold">
                    Contact Us Today!
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <!-- contact form and map --> */}
        <section className="text-neutral-700 dark:text-neutral-20 bg-neutral-0 dark:bg-neutral-904 pb-14 lg:pb-28">
          <div className="container">
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="col-span-2 lg:col-span-1 n20-box">
                <h4 className="mb-6 pb-6 border-b border-dashed border-neutral-30 dark:border-neutral-500">Get In Touch</h4>
                <form className="flex flex-col items-start gap-4 xxl:gap-6">
                  <div className="relative flex items-center gap-4 rounded-[32px] border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="input" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                      Your Name
                    </label>
                    <input type="text" placeholder="Enter Name..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                  <div className="relative flex items-center gap-4 rounded-[32px] border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="input" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                      Your Number
                    </label>
                    <input type="number" placeholder="Enter Number..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                  <div className="relative flex items-center gap-4 rounded-[32px] border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="input" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                      Your Email
                    </label>
                    <input type="email" placeholder="Enter Email..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                  <div className="relative flex items-center gap-4 rounded-2xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="input" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                      Your Name
                    </label>
                    <textarea rows={4} placeholder="Enter Name..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5"></textarea>
                  </div>
                  <button className="btn-primary">Send Message</button>
                </form>
              </div>
              <div className="col-span-2 lg:col-span-1 n20-box">
                <h4 className="mb-6 pb-6 border-b border-dashed border-neutral-30 dark:border-neutral-500">Find Us In Map</h4>
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d11135676.646532385!2d-103.61411605501429!3d37.899993456491686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1713936750924!5m2!1sen!2sbd" width="100%" height="85%" style={{ border: 0 }} allowFullScreen loading="lazy" className="rounded-xl" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ContactUS
