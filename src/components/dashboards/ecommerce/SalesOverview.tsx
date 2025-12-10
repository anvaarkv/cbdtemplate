import ProgressBar from '@/components/shared/ProgressBar'
const metrics = [
  { title: 'Total Profit', value: '$8,374(20.%)', bgColor: 'bg-success-300', width: 'w-[20%]' },
  { title: 'Total Income', value: '$8,374(80.%)', bgColor: 'bg-secondary-300', width: 'w-[80%]' },
  { title: 'Total Expenses', value: '$8,374(80.%)', bgColor: 'bg-warning-300', width: 'w-[66%]' }
]
const SalesOverview = () => {
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Sales Overview</h4>
      <div className="flex flex-col gap-4 lg:gap-6">
        {metrics.map((metric, index) => (
          <ProgressBar key={index} {...metric} />
        ))}
      </div>
    </div>
  )
}

export default SalesOverview
