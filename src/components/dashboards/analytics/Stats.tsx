import StatChart from '@/components/shared/StatChart'

const statsData = [
  {
    bgColor: 'bg-success-300/40',
    iconClass: 'las la-shopping-bag',
    iconColor: 'text-primary-300',
    chartClass: 'analytics-stat-chart-1',
    value: '714.52k',
    label: 'Weekly Sales',
    percentage: '75.8%',
    trend: 'up',
    trendColor: 'text-primary-300',
    chartColor: '#22C55E'
  },
  {
    bgColor: 'bg-secondary-300/40',
    iconClass: 'las la-user-friends',
    iconColor: 'text-secondary-300',
    chartClass: 'analytics-stat-chart-2',
    value: '1.35m',
    label: 'New Users',
    percentage: '44.8%',
    trend: 'up',
    trendColor: 'text-secondary-300',
    chartColor: '#9744FE'
  },
  {
    bgColor: 'bg-warning-300/40',
    iconClass: 'las la-shopping-basket',
    iconColor: 'text-warning-300',
    chartClass: 'analytics-stat-chart-3',
    value: '714.52k',
    label: 'Weekly Sales',
    percentage: '75.8%',
    trend: 'up',
    trendColor: 'text-warning-300',
    chartColor: '#C68916'
  },
  {
    bgColor: 'bg-error-300/40',
    iconClass: 'las la-bug',
    iconColor: 'text-error-300',
    chartClass: 'analytics-stat-chart-4',
    value: '714.52k',
    label: 'Weekly Sales',
    percentage: '75.8%',
    trend: 'up',
    trendColor: 'text-error-300',
    chartColor: '#FE6442'
  }
]

const Stats = () => {
  return (
    <>
      {statsData.map((stat, index) => (
        <div key={index} className="col-span-12 md:col-span-6 xxxl:col-span-3">
          <div className={`p-3 md:p-4 lg:p-6 xxl:p-8 rounded-xl ${stat.bgColor}`}>
            <div className="flex justify-between items-start">
              <span className="bg-neutral-0 dark:bg-neutral-904 rounded-lg size-14 xxl:size-16 f-center">
                <i className={`${stat.iconClass} text-4xl xxl:text-5xl ${stat.iconColor}`}></i>
              </span>
              <StatChart color={stat.chartColor} />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <h3 className="mb-4">{stat.value}</h3>
                <p className="text-xs shrink-0 xxl:m-text font-medium">{stat.label}</p>
              </div>
              <span className={`m-text rounded-full bg-neutral-0/50 dark:bg-neutral-904/50 ${stat.trendColor} inline-flex py-2 px-4 items-center gap-1`}>
                <i className={`las la-arrow-${stat.trend} text-lg`}></i> {stat.percentage}
              </span>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default Stats
