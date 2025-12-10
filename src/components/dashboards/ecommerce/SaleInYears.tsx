import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const SaleInYears = () => {
  const { isDark, isRtl } = useLayout()
  const chartData: ApexOptions = {
    series: [67],
    chart: {
      height: 250,
      type: 'radialBar',
      offsetY: -10
    },
    colors: ['#2C7BE5'],
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        track: {
          background: isDark ? '#343E56' : '#EBECEF'
        },
        dataLabels: {
          name: {
            fontSize: '14px',
            color: undefined,
            offsetY: 70
          },
          value: {
            offsetY: 35,
            fontSize: '22px',
            color: undefined,
            formatter: function (val) {
              return val + '%'
            }
          }
        }
      }
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        shadeIntensity: 0.15,
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 50, 65, 91]
      }
    },
    stroke: {
      dashArray: 4
    },
    labels: ['Median Ratio']
  }
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box overflow-hidden">
      <h4 className="bb-dashed-n30">Sale In Years</h4>
      <ReactApexChart options={chartData} series={chartData.series} height={250} type="radialBar" />
    </div>
  )
}

export default SaleInYears
