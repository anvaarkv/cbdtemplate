import AppStatChart from './AppStatChart'

const statsData = [
  {
    title: 'Total Active Users',
    value: '2.5k',
    percentage: '+2.6%',
    comparison: 'than last week'
  },
  {
    title: 'Total Installed',
    value: '2.5k',
    percentage: '+2.6%',
    comparison: 'than last week'
  },
  {
    title: 'Total Downloads',
    value: '2.5k',
    percentage: '+2.6%',
    comparison: 'than last week'
  }
]

const Stats = () => {
  return (
    <div className="col-span-12 grid grid-cols-12 gap-4 xxl:gap-6">
      {statsData.map((stat, index) => (
        <div key={index} className="col-span-12 sm:col-span-6 xxxl:col-span-4">
          <div className="white-box">
            <p className="m-text mb-4 pb-4 border-b border-dashed border-primary-75 font-medium">{stat.title}</p>
            <div className="flex justify-between gap-1">
              <div>
                <h4 className="mb-3">{stat.value}</h4>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="f-center size-6 rounded-full bg-primary-50 dark:bg-neutral-903 text-primary-300">
                      <i className="las la-arrow-up"></i>
                    </span>
                    <span className="m-text font-medium">{stat.percentage}</span>
                  </div>
                  <p className="max-md:hidden">{stat.comparison}</p>
                </div>
              </div>
              <AppStatChart />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Stats
