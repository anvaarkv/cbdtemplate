import CustomSelect from '@/components/shared/CustomSelect'
import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const WebsiteVisits = () => {
  const { isRtl } = useLayout()
  const chartData: ApexOptions = {
    chart: {
      height: 320,
      type: 'area',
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
        name: 'This Years',
        data: [25, 32, 38, 43, 47, 53, 75, 105, 152, 172, 208, 258]
      },
      {
        name: 'Last Years',
        data: [20, 24, 50, 42, 34, 40, 48, 65, 78, 104, 120, 140]
      }
    ],
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      lineCap: 'round',
      width: 3,
      colors: ['#2C7BE5', '#FFC861']
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: {
        show: false
      }
    },
    yaxis: {
      min: 0,
      max: 260,
      tickAmount: 5,
      labels: {
        formatter: function (v) {
          return '$' + v + 'k'
        },
        offsetX: 10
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
    colors: ['rgba(32, 183, 87, 0.51)', 'rgba(255, 200, 97, 0.51)'],
    responsive: [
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
    ],
    grid: {
      padding: {
        top: 10
      }
    }
  }
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center sm:justify-between gap-4 items-center">
        <div>
          <h4>Website visits</h4>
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
      <ReactApexChart options={chartData} series={chartData.series} type="area" height={320} />
    </div>
  )
}

export default WebsiteVisits
