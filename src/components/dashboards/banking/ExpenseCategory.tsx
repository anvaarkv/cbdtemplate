import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const ExpenseCategory = () => {
  const { isRtl } = useLayout()
  const chartData: ApexOptions = {
    series: [14, 23, 21, 17, 15, 10, 12, 17, 21],
    chart: {
      height: 350,
      type: 'polarArea'
    },
    colors: ['#2C7BE5', '#8E33FF', '#FFAB00', '#FF5630', '#5157D7', '#22C55E', '#C520FF', '#F043C0', '#00B8D9'],
    labels: ['Category 01', 'Category 02', 'Category 03', 'Category 04', 'Category 05', 'Category 06', 'Category 07', 'Category 08', 'Category 09'],
    stroke: {
      width: 2
    },
    fill: {
      opacity: 1
    },
    responsive: [
      {
        breakpoint: 1820,
        options: {
          chart: {
            height: 450
          }
        }
      },
      {
        breakpoint: 1200,
        options: {
          chart: {
            height: 500
          }
        }
      }
    ],
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '12px'
      },
      textAnchor: 'end',
      background: {
        enabled: false
      }
    },
    yaxis: {
      labels: {
        formatter: function (val) {
          return val + '%'
        }
      }
    },
    plotOptions: {
      polarArea: {
        rings: {
          strokeWidth: 1
        },
        spokes: {
          strokeWidth: 1
        }
      }
    },
    legend: {
      offsetX: isRtl ? -50 : 50,
      offsetY: window.innerWidth > 767 ? 6 : window.innerWidth > 1500 ? 14 : 0,
      itemMargin: {
        vertical: window.innerWidth > 767 ? 2 : window.innerWidth > 1500 ? 4 : 0
      },
      horizontalAlign: 'center',
      position: window.innerWidth > 1500 ? 'right' : 'bottom',
      markers: {
        offsetX: isRtl ? 6 : -6,
        size: 8
      }
    }
  }
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex justify-between items-center">
        <h4>Expenses Categories</h4>
        <p className="m-text mt-2">(+43%) than last year</p>
      </div>
      <div className="grid grid-cols-2 bb-dashed-n30 divide-x divide-neutral-30 divide-dashed dark:divide-neutral-500">
        <div className="col-span-1">
          <p className="m-text mb-3">Categories</p>
          <h3>9</h3>
        </div>
        <div className="col-span-1 ltr:pl-10 rtl:pr-10">
          <p className="m-text mb-3">Categories Cost</p>
          <h3>$18,765</h3>
        </div>
      </div>
      <div className="pie-chart xxl:w-[90%] xxl:mx-auto">
        <ReactApexChart options={chartData} series={chartData.series} type="polarArea" height={350} />
      </div>
    </div>
  )
}

export default ExpenseCategory
