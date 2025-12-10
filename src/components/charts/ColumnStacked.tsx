import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const ColumnStackedChart = () => {
  const options: ApexOptions = {
    series: [
      {
        name: 'PRODUCT A',
        data: [44, 55, 41, 67, 22, 43]
      },
      {
        name: 'PRODUCT B',
        data: [13, 23, 20, 8, 13, 27]
      },
      {
        name: 'PRODUCT C',
        data: [11, 17, 15, 15, 21, 14]
      },
      {
        name: 'PRODUCT D',
        data: [21, 7, 25, 13, 22, 8]
      }
    ],
    chart: {
      type: 'bar',
      height: 350,
      stacked: true,
      toolbar: {
        show: false
      },
      zoom: {
        enabled: true
      }
    },
    colors: ['#00A76F', '#8E33FF', '#FFAB00', '#FF5630'],
    fill: {
      colors: ['#00A76F', '#8E33FF', '#FFAB00', '#FF5630']
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: 'bottom',
            offsetX: -10,
            offsetY: 0
          }
        }
      }
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
        dataLabels: {
          total: {
            enabled: true,
            style: {
              fontSize: '13px',
              fontWeight: 900
            }
          }
        }
      }
    },
    xaxis: {
      type: 'datetime',
      categories: ['01/01/2011 GMT', '01/02/2011 GMT', '01/03/2011 GMT', '01/04/2011 GMT', '01/05/2011 GMT', '01/06/2011 GMT']
    },
    legend: {
      offsetY: 10,
      position: 'bottom',
      markers: {
        offsetX: 0,
        size: 6
      }
    }
  }
  return <ReactApexChart options={options} series={options.series} type="bar" height={300} />
}

export default ColumnStackedChart
