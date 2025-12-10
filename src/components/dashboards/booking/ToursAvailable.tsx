import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'
const ToursAvailable = () => {
  const { isDark } = useLayout()
  const chartData: ApexOptions = {
    chart: {
      type: 'radialBar',
      width: '100%',
      height: 300,
      sparkline: {
        enabled: false
      }
    },
    series: [33.5],
    legend: {
      show: false
    },
    colors: ['#2C7BE5'],
    plotOptions: {
      radialBar: {
        track: {
          background: isDark ? '#343E56' : '#EBECEF'
        },
        dataLabels: {
          value: {
            show: false
          },
          name: {
            offsetY: 5
          }
        },
        hollow: {
          size: '75%'
        }
      }
    },
    labels: ['33.5%']
  }
  return (
    <div className="col-span-12 lg:col-span-4 white-box overflow-hidden">
      <h4 className="bb-dashed-n30">Tours Available</h4>
      <ReactApexChart options={chartData} series={chartData.series} height={300} type="radialBar" />
      <div className="flex flex-col gap-5 border-t border-dashed border-neutral-30 dark:border-neutral-500 pt-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="size-3 rounded-full bg-primary-300"></div>
            <p className="l-text">Sold out</p>
          </div>
          <p className="l-text font-medium">120 Tours</p>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="size-3 rounded-full bg-primary-300/20"></div>
            <p className="l-text">Available</p>
          </div>
          <p className="l-text font-medium">66 Tours</p>
        </div>
      </div>
    </div>
  )
}

export default ToursAvailable
