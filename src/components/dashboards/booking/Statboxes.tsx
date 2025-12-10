import ProgressChart from './ProgressChart'

const statboxData = [
  {
    title: 'Total Income',
    amount: '$981.56',
    change: '88.2 AVG',
    changeType: 'increase',
    changeColor: 'text-primary-300'
  },
  {
    title: 'Pending for Payment',
    amount: '$251.56',
    change: '88.2 AVG',
    changeType: 'increase',
    changeColor: 'text-warning-300'
  },
  {
    title: 'Total Sold',
    amount: '$981.56',
    change: '88.2 AVG',
    changeType: 'increase',
    changeColor: 'text-primary-300'
  },
  {
    title: 'Total Cancelled',
    amount: '$981.56',
    change: '88.2 AVG',
    changeType: 'increase',
    changeColor: 'text-error-300'
  }
]

const Statboxes = () => {
  return (
    <div className="col-span-12 lg:col-span-8 4xl:col-span-6 grid grid-cols-2 gap-4 xxl:gap-6">
      {statboxData.map((stat, index) => (
        <div key={index} className="col-span-2 md:col-span-1 white-box xl:py-6">
          <p className="m-text font-medium bb-dashed-n30">{stat.title}</p>
          <div className="flex justify-between items-center">
            <div>
              <h4 className="mb-4">{stat.amount}</h4>
              <p className={stat.changeColor}>
                <i className={`las la-arrow-${stat.changeType === 'increase' ? 'up' : 'down'}`}></i> {stat.change}
              </p>
            </div>
            <ProgressChart />
          </div>
        </div>
      ))}
    </div>
  )
}

export default Statboxes
