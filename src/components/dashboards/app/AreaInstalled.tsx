import CustomSelect from '@/components/shared/CustomSelect'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const AreaInstalled = () => {
  const chartData: ApexOptions = {
    series: [
      {
        name: 'Asia',
        type: 'line',
        data: [20, 38, 38, 73, 55, 63, 44, 75, 53, 80, 40, 80]
      },
      {
        name: 'America',
        type: 'line',
        data: [85, 66, 76, 38, 86, 35, 62, 40, 40, 64, 50, 87]
      }
    ],
    chart: {
      height: 300,
      type: 'line',
      toolbar: {
        show: false
      }
    },
    legend: {
      show: true,
      offsetY: 10,
      markers: {
        size: 6
      }
    },
    colors: ['#63CC8A', '#FFC861'],
    stroke: {
      width: [3, 3],
      curve: 'smooth',
      lineCap: 'round',
      dashArray: [0, 5]
    },
    xaxis: {
      type: 'category',
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      tickAmount: 12,
      labels: {},
      axisTicks: {
        show: false
      },
      axisBorder: {
        show: false
      }
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 5,
      labels: {
        offsetX: -17
      }
    },
    fill: {
      opacity: 1
    },
    grid: {
      padding: {
        left: -10,
        bottom: 10
      },
      show: true,
      xaxis: {
        lines: {
          show: true
        }
      }
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            height: 300
          }
        }
      },
      {
        breakpoint: 570,
        options: {
          chart: {
            height: 240
          }
        }
      }
    ]
  }
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center sm:justify-between gap-4 items-center">
        <div>
          <h4>Area Installed</h4>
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
      <ReactApexChart options={chartData} series={chartData.series} type="line" height={300} />
    </div>
  )
}

export default AreaInstalled
