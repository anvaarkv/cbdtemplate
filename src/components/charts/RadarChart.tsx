import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const RadarChart = () => {
  const { isDark } = useLayout()
  const options: ApexOptions = {
    series: [
      {
        name: 'Series 1',
        data: [80, 50, 30, 40, 100, 20]
      },
      {
        name: 'Series 2',
        data: [20, 30, 40, 80, 20, 80]
      },
      {
        name: 'Series 3',
        data: [44, 76, 78, 13, 43, 10]
      }
    ],
    chart: {
      height: 310,
      type: 'radar',
      toolbar: {
        show: false
      },
      dropShadow: {
        enabled: true,
        blur: 1,
        left: 1,
        top: 1
      }
    },
    stroke: {
      width: 2
    },
    colors: ['#00A76F', '#FFAB00', '#8E33FF'],
    fill: {
      opacity: 0.1
    },
    markers: {
      size: 0
    },
    legend: {
      show: false
    },
    xaxis: {
      categories: ['2011', '2012', '2013', '2014', '2015', '2016']
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light'
    }
  }
  return <ReactApexChart options={options} series={options.series} type="radar" height={310} />
}

export default RadarChart
