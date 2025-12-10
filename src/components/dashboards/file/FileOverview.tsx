import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const fileOverviewData = [
  {
    icon: 'las la-file-image',
    bgColor: 'bg-primary-300/10',
    borderColor: 'border-primary-300',
    textColor: 'text-primary-300',
    title: 'Images',
    files: '223 Files',
    size: '11.18 Gb'
  },
  {
    icon: 'las la-file-video',
    bgColor: 'bg-secondary-300/10',
    borderColor: 'border-secondary-300',
    textColor: 'text-secondary-300',
    title: 'Media',
    files: '212 Files',
    size: '4.18 Gb'
  },
  {
    icon: 'las la-file-pdf',
    bgColor: 'bg-warning-300/10',
    borderColor: 'border-warning-300',
    textColor: 'text-warning-300',
    title: 'Documents',
    files: '254 Files',
    size: '5.18 Gb'
  },
  {
    icon: 'las la-file-alt',
    bgColor: 'bg-error-300/10',
    borderColor: 'border-error-300',
    textColor: 'text-error-300',
    title: 'Others',
    files: '23 Files',
    size: '21.18 Gb'
  }
]

const FileOverview = () => {
  const { isDark } = useLayout()
  const chartData: ApexOptions = {
    series: [67],
    chart: {
      height: 280,
      type: 'radialBar',
      offsetY: -25
    },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        track: {
          background: isDark ? '#404A60' : '#DFE0E4'
        },
        dataLabels: {
          name: {
            fontSize: '16px',
            color: '#2C7BE5',
            offsetY: 120
          },
          value: {
            offsetY: 76,
            fontSize: '22px',
            color: isDark ? '#dfe0e4' : '#404a60',
            formatter: function (val) {
              return val + '%'
            }
          }
        }
      }
    },

    stroke: {
      dashArray: 4
    },
    labels: ['Returning Customer'],
    fill: {
      colors: ['#2C7BE5'],
      opacity: 1
    }
  }
  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">File Overview</h4>
      <ReactApexChart options={chartData} series={chartData.series} type="radialBar" height={280} />
      <div className="flex flex-col gap-4 xxl:gap-8">
        {fileOverviewData.map((item, index) => (
          <div key={index} className="flex justify-between items-center">
            <div className="flex grow gap-4 xxl:gap-6">
              <span className={`size-14 shrink-0 flex justify-center ${item.bgColor} items-center rounded-lg border ${item.borderColor} ${item.textColor}`}>
                <i className={`${item.icon} text-3xl`}></i>
              </span>
              <div>
                <p className="l-text font-medium mb-2">{item.title}</p>
                <p className="s-text">{item.files}</p>
              </div>
            </div>
            <p className="l-text font-medium">{item.size}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FileOverview
