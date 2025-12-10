import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const AreaChart = () => {
  const { isDark, isRtl } = useLayout()
  const chartOptions: ApexOptions = {
    series: [
      {
        name: 'Income',
        data: [16800, 16800, 15500, 17800, 15500, 17000, 19000, 16000, 15000, 17000, 14000, 17000]
      }
    ],
    chart: {
      type: 'area',
      height: 230,
      zoom: {
        enabled: false
      },
      toolbar: {
        show: false
      }
    },
    colors: ['#00A76F'],
    dataLabels: {
      enabled: false
    },
    stroke: {
      width: 2,
      curve: 'smooth'
    },
    xaxis: {
      axisBorder: {
        color: isDark ? '#191e3a' : '#e0e6ed'
      }
    },
    yaxis: {
      opposite: isRtl ? true : false,
      labels: {
        offsetX: isRtl ? -40 : 0
      }
    },
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    legend: {
      horizontalAlign: 'left'
    },
    grid: {
      borderColor: isDark ? '#191e3a' : '#e0e6ed'
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light'
    }
  }
  return <ReactApexChart options={chartOptions} series={chartOptions.series} height={230} type="area" width={'100%'} />
}

export default AreaChart
