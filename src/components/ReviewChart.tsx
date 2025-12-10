import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const ReviewChart = () => {
  const chartData: ApexOptions = {
    chart: {
      type: 'bar',
      height: 168,
      width: 266,
      sparkline: {
        enabled: true
      },
      toolbar: {
        show: false
      },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800
      }
    },
    grid: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: false
    },
    series: [
      {
        name: 'Series 1',
        data: [8, 16, 22, 34, 22, 18, 16]
      }
    ],
    tooltip: {
      enabled: false
    },
    fill: {
      colors: [
        function ({ value }: { value: number }) {
          return value > 31 ? '#2C7BE5' : '#E9F2FC'
        }
      ]
      // colors: ["rgba(32, 183, 87, 0.30)"],
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: '40%',
        borderRadiusApplication: 'end'
      }
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      type: 'category',
      categories: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    },
    yaxis: {
      min: 0,
      max: 34,
      tooltip: {
        enabled: false
        // followCursor: true
      },
      labels: {
        show: false
      }
    }
  }
  return <ReactApexChart options={chartData} series={chartData.series} height={168} width={266} type="bar" />
}

export default ReviewChart
