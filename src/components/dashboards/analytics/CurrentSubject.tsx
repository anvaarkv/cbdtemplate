import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const CurrentSubject = () => {
  const { isRtl } = useLayout()
  const chartData: ApexOptions = {
    series: [
      {
        name: 'Series 1',
        data: [80, 50, 30, 40, 100, 20]
      },
      {
        name: 'Series 2',
        data: [20, 30, 40, 80, 20, 80]
      },
      {
        name: 'Series 3',
        data: [44, 76, 78, 13, 43, 10]
      }
    ],
    chart: {
      height: 310,
      type: 'radar',
      toolbar: {
        show: false
      },
      dropShadow: {
        enabled: true,
        blur: 1,
        left: 1,
        top: 1
      }
    },
    stroke: {
      width: 2
    },
    colors: ['#2C7BE5', '#FFAB00', '#8E33FF'],
    fill: {
      opacity: 0.1
    },
    markers: {
      size: 0
    },
    legend: {
      show: true,
      markers: {
        size: 6,
        offsetX: isRtl ? 4 : -4
      }
    },
    xaxis: {
      categories: ['2011', '2012', '2013', '2014', '2015', '2016']
    }
  }
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 overflow-hidden">
      <div className="white-box">
        <h4 className="bb-dashed-n30">Current Subject</h4>
        <ReactApexChart options={chartData} series={chartData.series} type="radar" height={310} />
      </div>
    </div>
  )
}

export default CurrentSubject
