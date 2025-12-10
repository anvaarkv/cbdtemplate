const Contacts = () => {
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <h4 className="bb-dashed-n30">Contacts</h4>
      <div className="flex flex-col gap-4 lg:gap-6 xxl:gap-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/avatar/avatar-big-1.png" width="60" alt="" />
            <div>
              <p className="l-text font-medium mb-2">Devon Lane</p>
              <p className="s-text">example@gmail.com</p>
            </div>
          </div>
          <span className="size-12 rounded-full bg-neutral-20 dark:bg-neutral-903 f-center">
            <i className="las la-arrow-right text-xl"></i>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/avatar/avatar-big-2.png" width="60" alt="" />
            <div>
              <p className="l-text font-medium mb-2">Kristin Watson</p>
              <p className="s-text">example@gmail.com</p>
            </div>
          </div>
          <span className="size-12 rounded-full bg-neutral-20 dark:bg-neutral-903 f-center">
            <i className="las la-arrow-right text-xl"></i>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/avatar/avatar-big-3.png" width="60" alt="" />
            <div>
              <p className="l-text font-medium mb-2">Esther Howard</p>
              <p className="s-text">example@gmail.com</p>
            </div>
          </div>
          <span className="size-12 rounded-full bg-neutral-20 dark:bg-neutral-903 f-center">
            <i className="las la-arrow-right text-xl"></i>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/avatar/avatar-big-4.png" width="60" alt="" />
            <div>
              <p className="l-text font-medium mb-2">Robert Fox</p>
              <p className="s-text">example@gmail.com</p>
            </div>
          </div>
          <span className="size-12 rounded-full bg-neutral-20 dark:bg-neutral-903 f-center">
            <i className="las la-arrow-right text-xl"></i>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/avatar/avatar-big-5.png" width="60" alt="" />
            <div>
              <p className="l-text font-medium mb-2">Darrell Steward</p>
              <p className="s-text">example@gmail.com</p>
            </div>
          </div>
          <span className="size-12 rounded-full bg-neutral-20 dark:bg-neutral-903 f-center">
            <i className="las la-arrow-right text-xl"></i>
          </span>
        </div>
      </div>
      <a href="#" className="h6 text-primary-300 inline-flex items-center gap-2 font-semibold mt-4 xl:mt-6">
        View All <i className="las la-arrow-right text-lg"></i>
      </a>
    </div>
  )
}

export default Contacts
