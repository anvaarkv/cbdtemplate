import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const LineChart = () => {
  const { isDark, isRtl } = useLayout()
  const options: ApexOptions = {
    series: [
      {
        name: 'Desktops',
        data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
      }
    ],
    chart: {
      height: 230,
      type: 'line',
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      colors: ['#00A76F']
    },
    colors: ['#00A76F'],
    grid: {
      borderColor: isDark ? '#191e3a' : '#e0e6ed',
      row: {
        opacity: 0.5
      }
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
      axisBorder: {
        color: isDark ? '#191e3a' : '#e0e6ed'
      }
    }
  }
  return <ReactApexChart options={options} series={options.series} type="line" height={230} />
}

export default LineChart
