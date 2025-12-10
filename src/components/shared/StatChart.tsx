import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

interface StatChartProps {
  color: string
}

const StatChart = ({ color = '#2C7BE5' }: StatChartProps) => {
  const chartData: ApexOptions = {
    series: [
      {
        name: 'Desktops',
        data: [5, 38, 52, 58, 85, 60, 40, 48, 38, 18, 29, 38]
      }
    ],
    chart: {
      height: 100,
      width: 230,
      type: 'line',
      zoom: {
        enabled: false
      },
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      lineCap: 'round',
      width: 3
    },
    xaxis: {
      tooltip: {
        enabled: false
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      labels: {
        show: false
      }
    },
    colors: [color],
    yaxis: {
      labels: {
        show: false
      },
      tooltip: {
        enabled: false
      },
      min: 0,
      max: 90
    },
    grid: {
      show: false
    }
  }
  return <ReactApexChart options={chartData} height={80} series={chartData.series} type="line" />
}

export default StatChart
