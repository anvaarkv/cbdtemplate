const TopApps = () => {
  const topAppsData = [
    {
      icon: 'lab la-behance',
      name: 'Behance',
      platform: 'Windows',
      price: 'Free',
      rating: '4.7',
      reviews: '1.95k'
    },
    {
      icon: 'lab la-github',
      name: 'Github',
      platform: 'Mac',
      price: '$44.65',
      rating: '4.7',
      reviews: '1.95k'
    },
    {
      icon: 'lab la-evernote',
      name: 'Evernote',
      platform: 'Windows',
      price: 'Free',
      rating: '4.7',
      reviews: '1.95k'
    },
    {
      icon: 'lab la-google-drive',
      name: 'Drive',
      platform: 'Mac',
      price: '$44.65',
      rating: '4.7',
      reviews: '1.95k'
    },
    {
      icon: 'lab la-chrome',
      name: 'Chrome',
      platform: 'Mac',
      price: '$44.65',
      rating: '4.7',
      reviews: '1.95k'
    },
    {
      icon: 'lab la-dropbox',
      name: 'Dropbox',
      platform: 'Windows',
      price: 'Free',
      rating: '4.7',
      reviews: '1.95k'
    }
  ]

  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <h4 className="bb-dashed-n30">Top Rated Applications</h4>
      <div className="flex flex-col gap-6 xxl:gap-8">
        {topAppsData.map((app, index) => (
          <div key={index} className="flex justify-between items-center">
            <div className="flex gap-4 xxl:gap-6 items-center">
              <span className="size-14 rounded-lg border border-neutral-40 bg-neutral-20 dark:bg-neutral-903 dark:border-neutral-500 f-center">
                <i className={`${app.icon} text-4xl text-primary-300`}></i>
              </span>
              <div className="flex flex-col gap-2">
                <p className="l-text font-medium">{app.name}</p>
                <p className="flex items-center gap-1">
                  <i className={`lab la-${app.platform.toLowerCase()}`}></i>
                  <span className="s-text">{app.platform}</span>
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className={`inline-flex py-1 px-4 rounded-lg ${app.price === 'Free' ? 'bg-primary-50 text-primary-300' : 'bg-secondary-50 dark:bg-neutral-903 text-secondary-300'} s-text font-medium border border-neutral-30 dark:border-neutral-500`}>{app.price}</span>
              <p className="flex items-center gap-1">
                <i className="las la-star text-warning-300 text-xl"></i>
                <span className="font-medium">
                  {app.rating} <span className="text-neutral-100 font-normal">({app.reviews})</span>
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopApps
