import CustomSelect from '@/components/shared/CustomSelect'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const DataActivity = () => {
  const chartData: ApexOptions = {
    series: [
      {
        name: 'Images',
        data: [44, 55, 41, 67, 22, 43, 10]
      },
      {
        name: 'Media',
        data: [13, 23, 20, 8, 13, 27, 20]
      },
      {
        name: 'Documents',
        data: [11, 17, 15, 15, 21, 14, 15]
      },
      {
        name: 'Other',
        data: [21, 7, 25, 13, 22, 8, 35]
      }
    ],
    chart: {
      type: 'bar',
      height: 310,
      stacked: true,
      toolbar: {
        show: false
      },
      zoom: {
        enabled: true
      }
    },
    colors: ['#2C7BE5', '#FFAB00', '#FF5630', '#8E33FF'],
    fill: {
      colors: ['#2C7BE5', '#FFAB00', '#FF5630', '#8E33FF'],
      opacity: 1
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
        borderRadius: 8,
        columnWidth: 20
      }
    },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      labels: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: {
      offsetY: 10,
      position: 'bottom',
      itemMargin: {
        horizontal: 10
      },
      markers: {
        offsetX: 0,
        size: 6
      }
    }
  }
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box overflow-hidden">
      <div className="bb-dashed-n30 flex flex-col justify-center sm:flex-row sm:justify-between items-center gap-4">
        <h4>Data Activity</h4>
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
      <ReactApexChart className="w-full" height={310} options={chartData} series={chartData.series} type="bar" />
    </div>
  )
}

export default DataActivity
