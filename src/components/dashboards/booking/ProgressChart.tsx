import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const ProgressChart = ({ color = '#2C7BE5', progress = 33.5 }: { color?: string; progress?: number }) => {
  const { isDark } = useLayout()
  const chartData: ApexOptions = {
    chart: {
      type: 'radialBar',
      height: 140,
      sparkline: {
        enabled: false
      }
    },
    series: [progress],
    legend: {
      show: false
    },
    stroke: {
      lineCap: 'round'
    },
    colors: [color],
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
          size: '55%'
        }
      }
    },
    labels: [`${progress}%`],
    grid: {
      padding: {
        top: -16,
        bottom: -20
      }
    }
  }
  return <ReactApexChart options={chartData} series={chartData.series} width={140} height={140} type="radialBar" />
}

export default ProgressChart
