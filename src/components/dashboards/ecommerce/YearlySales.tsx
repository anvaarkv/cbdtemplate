import CustomSelect from '@/components/shared/CustomSelect'
import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const YearlySales = () => {
  const { isDark, isRtl } = useLayout()
  const chartData: ApexOptions = {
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
    chart: {
      width: '100%',
      height: 330,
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
    plotOptions: {
      bar: {
        columnWidth: window.innerWidth < 768 ? '10' : window.innerWidth < 1400 ? '13' : '20',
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
      colors: ['#2C7BE5', '#FFC861', '#4371E9'],
      dashArray: [0, 0, 10],
      curve: ['straight', 'straight', 'smooth']
    },

    legend: {
      show: true,
      offsetY: 10,
      markers: {
        size: 6,
        offsetX: isRtl ? 4 : -4
      }
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      labels: {
        style: {
          colors: !isDark ? '#404A60' : '#EBECEF'
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        color: !isDark ? '#404A60' : '#EBECEF'
      }
    },
    yaxis: [
      {
        seriesName: 'Website Blog',
        labels: {
          offsetX: -40,
          show: window.innerWidth > 768 ? true : false,
          style: {
            colors: !isDark ? '#404A60' : '#EBECEF'
          }
        }
      },
      {
        seriesName: 'chart 2',
        max: 70,
        labels: {
          show: false
        }
      },
      {
        seriesName: 'Social Media',
        max: 30,
        labels: {
          show: false
        }
      }
    ],
    colors: ['#2C7BE5', '#FFC861'],
    fill: {
      colors: ['#2C7BE5', '#FFC861', '#4371E9'],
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
      borderColor: isDark ? '#404A60' : '#EBECEF',
      padding: {
        left: -20
      }
    }
  }
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center sm:justify-between gap-4 items-center">
        <div>
          <h4>Yearly Sales</h4>
          <p className="m-text mt-2">(+43%) than last year</p>
        </div>
        <div className="flex items-center gap-3">
          <span>Sort By : </span>
          <CustomSelect
            options={[
              { label: 'Last 15 Days', value: 'day' },
              { label: 'Last 1 Month', value: 'week' },
              { label: 'Last 6 Month', value: 'year' }
            ]}
          />
        </div>
      </div>
      <ReactApexChart options={chartData} series={chartData.series} height={330} type="line" />
    </div>
  )
}

export default YearlySales
