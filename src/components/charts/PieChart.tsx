import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const PieChart = () => {
  const { isDark } = useLayout()
  const options: ApexOptions = {
    series: [44, 55, 41, 17, 15],
    chart: {
      type: 'pie',
      height: 350
    },
    colors: ['#00A76F', '#FFAB00', '#FF5630', '#8E33FF', '#00B8D9'],
    fill: {
      colors: ['#00A76F', '#FFAB00', '#FF5630', '#8E33FF', '#00B8D9']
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
      position: window.innerWidth > 1400 ? 'right' : 'bottom',
      itemMargin: {
        vertical: window.innerWidth > 1500 ? 4 : 2
      },
      horizontalAlign: 'center',
      markers: {
        size: 6,
        offsetX: -4
      },
      offsetX: 50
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
    <div className="pie-chart">
      <ReactApexChart options={options} series={options.series} type="pie" height={350} />
    </div>
  )
}

export default PieChart
