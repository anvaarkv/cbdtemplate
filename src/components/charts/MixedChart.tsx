import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const MixedChart = () => {
  const options: ApexOptions = {
    chart: {
      width: '100%',
      height: 350,
      type: 'line',
      toolbar: {
        show: false
      },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800
      }
    },
    series: [
      {
        name: 'Website Blog',
        type: 'column',
        data: [40, 50, 44, 31, 22, 43, 20, 35, 22, 32, 30, 16]
      },
      {
        name: 'chart 2',
        type: 'area',
        data: [15, 28, 20, 25, 18, 30, 22, 36, 32, 46, 30, 27]
      },
      {
        name: 'Social Media',
        type: 'line',
        data: [5, 8, 6, 5, 7, 8, 7, 6, 8, 4, 6, 3]
      }
    ],
    plotOptions: {
      bar: {
        columnWidth: window.innerWidth < 768 ? '10' : window.innerWidth < 1400 ? '13' : '16',
        dataLabels: {
          position: 'center'
        }
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      width: [0, 3, 3],
      colors: ['#00A76F', '#FFAB00', '#8E33FF'],
      dashArray: [0, 0, 10],
      curve: ['straight', 'straight', 'smooth']
    },

    legend: {
      show: false
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: {
        show: false
      }
    },
    yaxis: [
      {
        seriesName: 'Website Blog',
        min: 0,
        labels: {
          offsetX: -40,
          show: window.innerWidth > 768 ? true : false
        }
      },
      {
        seriesName: 'chart 2',
        min: 0,
        max: 70,
        labels: {
          show: false
        }
      },
      {
        seriesName: 'Social Media',
        min: 0,
        max: 30,
        labels: {
          show: false
        }
      }
    ],
    colors: ['#00A76F', '#FFAB00'],
    fill: {
      colors: ['#00A76F', '#FFAB00', '#8E33FF'],
      opacity: [1, 0.1, 1]
    },
    responsive: [
      {
        breakpoint: 570,
        options: {
          chart: {
            height: 250
          }
        }
      }
    ],
    grid: {
      padding: {
        left: -20
      }
    }
  }
  return <ReactApexChart options={options} series={options.series} type="bar" height={300} />
}

export default MixedChart
