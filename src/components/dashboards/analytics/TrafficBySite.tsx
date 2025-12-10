const TrafficBySite = () => {
  return (
    <div className="col-span-12 xl:col-span-5 xxl:col-span-4 white-box">
      <h4 className="bb-dashed-n30">Traffic by Site</h4>
      <div className="flex flex-col gap-6 xxl:gap-8">
        <div className="flex justify-between items-center">
          <div className="flex gap-4 xxl:gap-6 items-center">
            <span className="size-14 rounded-lg border border-neutral-40 bg-neutral-20 dark:bg-neutral-903 dark:border-neutral-500 f-center">
              <i className="lab la-facebook text-4xl text-primary-300"></i>
            </span>
            <div className="flex flex-col gap-2">
              <p className="l-text font-medium">Facebook</p>
              <p className="flex items-center gap-1">
                <i className="lab la-windows"></i>
                <span className="s-text">Windows</span>
              </p>
            </div>
          </div>
          <h4>36.75k</h4>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-4 xxl:gap-6 items-center">
            <span className="size-14 rounded-lg border border-neutral-40 bg-neutral-20 dark:bg-neutral-903 dark:border-neutral-500 f-center">
              <i className="lab la-google text-4xl text-primary-300"></i>
            </span>
            <div className="flex flex-col gap-2">
              <p className="l-text font-medium">Google</p>
              <p className="flex items-center gap-1">
                <i className="lab la-apple"></i>
                <span className="s-text">Mac</span>
              </p>
            </div>
          </div>
          <h4>96.75k</h4>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-4 xxl:gap-6 items-center">
            <span className="size-14 rounded-lg border border-neutral-40 bg-neutral-20 dark:bg-neutral-903 dark:border-neutral-500 f-center">
              <i className="lab la-linkedin-in text-4xl text-primary-300"></i>
            </span>
            <div className="flex flex-col gap-2">
              <p className="l-text font-medium">Linkedin</p>
              <p className="flex items-center gap-1">
                <i className="lab la-apple"></i>
                <span className="s-text">Mac</span>
              </p>
            </div>
          </div>
          <h4>32.75k</h4>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-4 xxl:gap-6 items-center">
            <span className="size-14 rounded-lg border border-neutral-40 bg-neutral-20 dark:bg-neutral-903 dark:border-neutral-500 f-center">
              <i className="lab la-twitter text-4xl text-primary-300"></i>
            </span>
            <div className="flex flex-col gap-2">
              <p className="l-text font-medium">Twitter</p>
              <p className="flex items-center gap-1">
                <i className="lab la-windows"></i>
                <span className="s-text">Windows</span>
              </p>
            </div>
          </div>
          <h4>14.75k</h4>
        </div>
      </div>
    </div>
  )
}

export default TrafficBySite
