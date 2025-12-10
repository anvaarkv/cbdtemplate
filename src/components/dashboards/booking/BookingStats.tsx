import CustomSelect from '@/components/shared/CustomSelect'
import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const BookingStats = () => {
  const { isRtl } = useLayout()
  const chartData: ApexOptions = {
    chart: {
      height: 320,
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
        name: 'Sold',
        data: [77, 78, 38, 38, 38, 73, 73, 54, 54, 17, 17, 58],
        type: 'line'
      },
      {
        name: 'Cancelled',
        data: [36, 36, 63, 63, 13, 13, 60, 60, 40, 40, 82, 82],
        type: 'line'
      }
    ],
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      lineCap: 'round',
      width: 2,
      colors: ['#2C7BE5', '#FFC861']
    },
    xaxis: {
      categories: ['01 Jan', '02 Jan', '03 Jan', '04 Jan', '05 Jan', '06 Jan', '07 Jan', '08 Jan', '09 Jan', '10 Jan', '11 Jan', '12 Jan'],
      axisBorder: {
        show: false
      }
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 5,
      labels: {
        formatter: function (v) {
          return v + ''
        }
      }
    },
    legend: {
      show: true,
      offsetY: 10,
      markers: {
        size: 6,
        offsetX: isRtl ? 4 : -4
      }
    },
    colors: ['rgba(32, 183, 87)', 'rgba(255, 200, 97)'],
    responsive: [
      {
        breakpoint: 1820,
        options: {
          chart: {
            height: 340
          }
        }
      },
      {
        breakpoint: 1600,
        options: {
          chart: {
            height: 308
          }
        }
      },
      {
        breakpoint: 992,
        options: {
          chart: {
            height: 350
          }
        }
      },
      {
        breakpoint: 570,
        options: {
          chart: {
            height: 250
          }
        }
      },
      {
        breakpoint: 400,
        options: {
          chart: {
            height: 200
          }
        }
      }
    ]
  }
  return (
    <div className="col-span-12 lg:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center sm:justify-between gap-4 items-center">
        <div>
          <h4>Statictics</h4>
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
      <ReactApexChart options={chartData} series={chartData.series} height={320} type="line" />
    </div>
  )
}

export default BookingStats
