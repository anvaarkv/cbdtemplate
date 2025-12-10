import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const SaleByPerson = () => {
  const { isDark, isRtl } = useLayout()
  const chartData: ApexOptions = {
    series: [44, 55, 67, 83],
    chart: {
      height: 350,
      type: 'radialBar'
    },
    colors: ['#00B8D9', '#2C7BE5', '#FFAB00', '#FF5630'],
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
              return '249'
            }
          }
        }
      }
    },
    legend: {
      show: true,
      position: 'bottom',
      horizontalAlign: 'center',
      markers: {
        size: 6,
        offsetX: isRtl ? 4 : -4
      }
    },
    labels: ['Team A', 'Team B', 'Team C', 'Team D']
  }
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box overflow-hidden">
      <h4 className="bb-dashed-n30">Sale By Person</h4>
      <ReactApexChart options={chartData} series={chartData.series} height={350} type="radialBar" />
    </div>
  )
}

export default SaleByPerson
