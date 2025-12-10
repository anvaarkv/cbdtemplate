import StatChart from '@/components/shared/StatChart'

const statsData = [
  {
    color: 'bg-success-300/40',
    icon: '/images/ada.png',
    value: '714.52k',
    name: 'Cardano ADA',
    percentage: '75.8%',
    trend: 'up',
    chartColor: '#22C55E'
  },
  {
    color: 'bg-secondary-300/40',
    icon: '/images/usdt.png',
    value: '$324.63',
    name: 'Tether USDT',
    percentage: '44.8%',
    trend: 'up',
    chartColor: '#9744FE'
  },
  {
    color: 'bg-warning-300/40',
    icon: '/images/btc.png',
    value: '$458.45',
    name: 'Bitcoin BTC',
    percentage: '75.8%',
    trend: 'up',
    chartColor: '#C68916'
  },
  {
    color: 'bg-error-300/40',
    icon: '/images/eth.png',
    value: '$657.12',
    name: 'Ethereum ETC',
    percentage: '75.8%',
    trend: 'up',
    chartColor: '#FE6442'
  }
]

const Stats = () => {
  return (
    <>
      {statsData.map((stat, index) => (
        <div key={index} className="col-span-12 md:col-span-6 xxxl:col-span-3">
          <div className={`p-3 md:p-4 lg:p-6 xxl:p-8 rounded-xl ${stat.color}`}>
            <div className="flex justify-between items-start">
              <span className="bg-neutral-0 dark:bg-neutral-904 rounded-lg size-14 shrink-0 xxl:size-16 f-center">
                <img src={stat.icon} width="48" alt="" />
              </span>
              <StatChart color={stat.chartColor} />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <h3 className="mb-4">{stat.value}</h3>
                <p className="text-xs shrink-0 xxl:m-text font-medium">{stat.name}</p>
              </div>
              <span className={`m-text rounded-full bg-neutral-0/50 dark:bg-neutral-904/50 inline-flex py-2 px-4 items-center gap-1`}>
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
