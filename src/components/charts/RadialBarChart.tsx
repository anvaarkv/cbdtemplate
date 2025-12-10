import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const RadialBarChart = () => {
  const { isDark, isRtl } = useLayout()
  const options: ApexOptions = {
    series: [44, 55, 67, 83],
    chart: {
      height: 350,
      type: 'radialBar'
    },
    colors: ['#00B8D9', '#00A76F', '#FFAB00', '#FF5630'],
    plotOptions: {
      radialBar: {
        track: {
          background: isDark ? '#343E56' : '#EBECEF'
        },
        dataLabels: {
          name: {
            fontSize: '22px'
          },
          value: {
            fontSize: '16px'
          },
          total: {
            show: true,
            label: 'Total',
            formatter: function (w) {
              // By default this function returns the average of all series. The below is just an example to show the use of custom formatter function
              return '249'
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
    labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E']
  }
  return <ReactApexChart options={options} series={options.series} type="radialBar" height={350} />
}

export default RadialBarChart
