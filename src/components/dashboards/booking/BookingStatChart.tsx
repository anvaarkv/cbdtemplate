import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const BookingStatChart = ({ color = '#2C7BE5' }: { color: string }) => {
  const chartData: ApexOptions = {
    series: [
      {
        name: 'Desktops',
        data: [5, 38, 52, 58, 85, 60, 40, 48, 38, 18, 29, 38]
      }
    ],
    chart: {
      height: 60,
      width: '100%',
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
      }
    },
    grid: {
      show: false,
      padding: {
        top: -30,
        bottom: -25,
        left: -15,
        right: -15
      }
    }
  }
  return <ReactApexChart options={chartData} series={chartData.series} height={60} type="line" />
}

export default BookingStatChart
