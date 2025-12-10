const Stats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xxl:gap-6">
      <div className="white-box">
        <div className="flex items-center gap-4 xxl:gap-6 mb-5 xxl:mb-7">
          <span className="size-12 xl:size-[68px] rounded-xl bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
            <i className="lab la-dropbox text-3xl xl:text-[44px]"></i>
          </span>
          <div>
            <p className="m-text font-medium mb-3">File</p>
            <h4>Dropbox</h4>
          </div>
        </div>
        <div className="mb-4 rounded-xl bg-neutral-30 h-1 dark:bg-neutral-903">
          <div className="w-1/2 bg-primary-300 rounded-xl h-1"></div>
        </div>
        <p className="s-text">2.24 Gb / 22.35 Gb</p>
      </div>
      <div className="white-box">
        <div className="flex items-center gap-4 xxl:gap-6 mb-5 xxl:mb-7">
          <span className="size-12 xl:size-[68px] rounded-xl bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
            <i className="lab la-google-drive text-3xl xl:text-[44px]"></i>
          </span>
          <div>
            <p className="m-text font-medium mb-3">File</p>
            <h4>Drive</h4>
          </div>
        </div>
        <div className="mb-4 rounded-xl bg-neutral-30 h-1 dark:bg-neutral-903">
          <div className="w-1/2 bg-primary-300 rounded-xl h-1"></div>
        </div>
        <p className="s-text">4.47 Gb / 22.35 Gb</p>
      </div>
      <div className="white-box">
        <div className="flex items-center gap-4 xxl:gap-6 mb-5 xxl:mb-7">
          <span className="size-12 xl:size-[68px] rounded-xl bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
            <i className="las la-cloud text-3xl xl:text-[44px]"></i>
          </span>
          <div>
            <p className="m-text font-medium mb-3">File</p>
            <h4>OneDrive</h4>
          </div>
        </div>
        <div className="mb-4 rounded-xl bg-neutral-30 h-1 dark:bg-neutral-903">
          <div className="w-1/2 bg-primary-300 rounded-xl h-1"></div>
        </div>
        <p className="s-text">11.18 Gb / 22.35 Gb</p>
      </div>
      <div className="white-box">
        <div className="flex items-center gap-4 xxl:gap-6 mb-5 xxl:mb-7">
          <span className="size-12 xl:size-[68px] rounded-xl bg-primary-300/10 text-primary-300 f-center border border-neutral-30 dark:border-neutral-500">
            <i className="lab la-apple text-3xl xl:text-[44px]"></i>
          </span>
          <div>
            <p className="m-text font-medium mb-3">File</p>
            <h4>IClound</h4>
          </div>
        </div>
        <div className="mb-4 rounded-xl bg-neutral-30 h-1 dark:bg-neutral-903">
          <div className="w-1/2 bg-primary-300 rounded-xl h-1"></div>
        </div>
        <p className="s-text">12.18 Gb / 15.35 Gb</p>
      </div>
    </div>
  )
}

export default Stats
