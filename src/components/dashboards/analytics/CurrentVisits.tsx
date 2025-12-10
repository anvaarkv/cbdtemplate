import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const CurrentVisits = () => {
  const { isRtl } = useLayout()
  const chartData: ApexOptions = {
    series: [44, 55, 41, 17, 15],
    chart: {
      type: 'pie',
      height: 400
    },
    colors: ['#2C7BE5', '#FFAB00', '#FF5630', '#8E33FF', '#00B8D9'],
    fill: {
      colors: ['#2C7BE5', '#FFAB00', '#FF5630', '#8E33FF', '#00B8D9']
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            value: {
              fontSize: '16px',
              offsetY: 2
            }
          }
        }
      }
    },
    legend: {
      show: true,
      position: 'bottom',
      itemMargin: {
        vertical: window.innerWidth > 1500 ? 4 : 2
      },
      horizontalAlign: 'center',
      markers: {
        size: 6,
        offsetX: isRtl ? 4 : -4
      }
    },
    labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
    dataLabels: {
      style: {
        fontSize: '10px',
        fontWeight: 400
      }
    }
  }
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box overflow-hidden">
      <h4 className="bb-dashed-n30">Current visits</h4>
      <ReactApexChart options={chartData} series={chartData.series} type="pie" height={400} />
    </div>
  )
}

export default CurrentVisits
