import CustomSelect from '@/components/shared/CustomSelect'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const BalanceStats = () => {
  const chartData: ApexOptions = {
    chart: {
      height: 370,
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
        data: [0, 100, 30, 165, 85, 205, 105, 245, 75, 225, 150, 230]
      },
      {
        name: 'Last Years',
        data: [0, 60, 24, 88, 50, 112, 57, 130, 36, 108, 70, 120]
      }
    ],
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      lineCap: 'round',
      width: 2,
      dashArray: [5, 0],
      colors: ['#FFC861', '#2C7BE5']
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: {
        show: false
      }
    },
    yaxis: {
      min: 0,
      max: 300,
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
        size: 6
      }
    },
    colors: ['#FFC861', '#2C7BE5'],
    fill: {
      type: 'gradient',
      colors: ['rgba(255, 200, 97, 0.51)', 'rgba(44, 123, 229, 0.5)'],
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.9,
        opacityTo: 0.3,
        stops: [0, 100]
      }
    },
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
    ]
  }
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center sm:justify-between gap-4 items-center">
        <div>
          <h4>Balance statictics</h4>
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
      <ReactApexChart options={chartData} series={chartData.series} type="area" height={370} />
    </div>
  )
}

export default BalanceStats
