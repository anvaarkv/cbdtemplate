import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const AppStatChart = () => {
  const primaryColorVal = localStorage.getItem('primaryColor') || getComputedStyle(document.documentElement).getPropertyValue('--primary-color')
  function cssColorToRgb(cssColor: string) {
    const [r, g, b] = cssColor.split(' ')
    return `rgb(${r}, ${g}, ${b})`
  }
  const primaryColor = cssColorToRgb(primaryColorVal)
  const chartData: ApexOptions = {
    chart: {
      height: 80,
      width: 130,
      type: 'area',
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
      curve: 'smooth',
      width: 1
    },
    series: [
      {
        name: 'Series 1',
        data: [10, 25, 16, 36, 18, 20, 17, 24, 16, 28, 18, 38, 14]
      }
    ],
    tooltip: {
      enabled: false
    },
    colors: [primaryColor],
    fill: {
      colors: [primaryColor],
      opacity: 1,
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'vertical',
        shadeIntensity: 0.3,
        gradientToColors: undefined,
        inverseColors: false,
        opacityFrom: 0.7,
        opacityTo: 0.1,
        stops: [0, 90, 100],
        colorStops: []
      }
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
    yaxis: {
      tooltip: {
        enabled: false
        // followCursor: true
      },
      labels: {
        show: false
      }
    }
  }
  return <ReactApexChart options={chartData} series={chartData.series} type="area" height={80} width={130} />
}

export default AppStatChart
