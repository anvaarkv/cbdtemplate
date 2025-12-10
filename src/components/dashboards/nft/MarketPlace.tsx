import useCountdown from '@/utils/countDown'
import { useLayout } from '@/utils/layoutProvider'
import { ApexOptions } from 'apexcharts'
import { useState } from 'react'
import ReactApexChart from 'react-apexcharts'

const MarketPlace = () => {
  const { isRtl } = useLayout()
  const { days, hours, minutes, seconds } = useCountdown(new Date('2029-07-01T00:00:00Z'))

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
        name: 'Artwork',
        data: [77, 78, 38, 38, 38, 73, 73, 54, 54, 17, 17, 58],
        type: 'line'
      },
      {
        name: 'Auction',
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
      colors: ['#2C7BE5', '#FFAB00']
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
        size: 5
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
  const [selected, setSelected] = useState('all')
  const filter = ['All', '1m', '6m', '1y']
  return (
    <div className="col-span-12 grid grid-cols-12 lg:divide-x divide-neutral-30 dark:divide-neutral-500 bg-neutral-0 rounded-xl dark:bg-neutral-904">
      <div className="col-span-12 lg:col-span-7 xl:col-span-8 p-4 xl:p-6 xxl:p-8">
        <div className="flex justify-between items-center flex-wrap gap-5 bb-dashed-primary">
          <h4>Marketplace</h4>
          <div className="flex gap-2">
            {filter.map((item) => (
              <button key={item} className={`rounded-lg px-3 border border-primary-300 py-2 font-semibold ${selected === item.toLowerCase() ? 'bg-primary-300 text-neutral-0' : 'bg-primary-5 text-primary-300'}`} onClick={() => setSelected(item.toLowerCase())}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="bb-dashed-primary">
          <div className="max-w-md mx-auto flex justify-between">
            <div>
              <h4 className="mb-2">36.48k</h4>
              <p className="s-text font-medium">Artworks</p>
            </div>
            <div className="h-14 shrink-0 w-px border-l border-primary-75 border-dashed"></div>
            <div>
              <h4 className="mb-2">92.48k</h4>
              <p className="s-text font-medium">Auction</p>
            </div>
          </div>
        </div>
        <ReactApexChart options={chartData} series={chartData.series} type="line" height={320} />
      </div>
      <div className="col-span-12 lg:col-span-5 xl:col-span-4 p-4 xl:p-6 xxl:p-8">
        <div className="flex justify-between items-center mb-6 xl:mb-8">
          <div className="flex items-center gap-4">
            <img src="/images/users/user-m-1.png" width="48" className="rounded-full" alt="" />
            <div>
              <p className="xl-text font-medium mb-2">Trendy Fashion Portraits</p>
              <span className="s-text">Artwork</span>
            </div>
          </div>
          <button className="text-4xl f-center">
            <i className="las la-share-alt-square"></i>
          </button>
        </div>
        <div className="mb-6 xl:mb-8">
          <div className="flex items-center gap-2">
            <i className="lab la-ethereum text-2xl"></i>
            <p className="l-text font-medium">346.12 ETH</p>
          </div>
          <p className="s-text text-primary-300">+586.85 (40.6%)</p>
        </div>
        <p className="mb-5 xxl:mb-8">NFT art is a digital asset that is collectable, unique, and non-transferrable, Cortes explained Every NFT is unique duplicated.</p>
        <div className="flex justify-between mb-5 xxl:mb-8">
          <div>
            <p className="s-text mb-2">Current Bid</p>
            <h4>342.74 ETH</h4>
          </div>
          <div className="h-14 shrink-0 w-px border-l border-primary-75 border-dashed"></div>
          <div>
            <p className="s-text mb-2">Highest Bid</p>
            <h4>348.74 ETH</h4>
          </div>
        </div>
        <div className="bb-dashed-primary flex justify-between items-center">
          <div className="flex flex-col items-center">
            <p className="s-text mb-4">Days</p>
            <div className="size-12 xxl:size-14 bg-primary-5 rounded-md border border-neutral-30 dark:border-neutral-500 f-center">
              <p className="l-text font-medium"> {days} </p>
            </div>
          </div>
          <p className="text-xl pt-7">:</p>
          <div className="flex flex-col items-center">
            <p className="s-text mb-4">Hours</p>
            <div className="size-12 xxl:size-14 bg-primary-5 rounded-md border border-neutral-30 dark:border-neutral-500 f-center">
              <p className="l-text font-medium"> {hours} </p>
            </div>
          </div>
          <p className="text-xl pt-7">:</p>
          <div className="flex flex-col items-center">
            <p className="s-text mb-4">Minutes</p>
            <div className="size-12 xxl:size-14 bg-primary-5 rounded-md border border-neutral-30 dark:border-neutral-500 f-center">
              <p className="l-text font-medium"> {minutes} </p>
            </div>
          </div>
          <p className="text-xl pt-7">:</p>
          <div className="flex flex-col items-center">
            <p className="s-text mb-4">Seconds</p>
            <div className="size-12 xxl:size-14 bg-primary-5 rounded-md border border-neutral-30 dark:border-neutral-500 f-center">
              <p className="l-text font-medium"> {seconds} </p>
            </div>
          </div>
        </div>
        <div className="flex gap-4 flex-wrap">
          <a href="#" className="btn-primary">
            View Details
          </a>
          <a href="#" className="btn-error">
            Bid Now
          </a>
        </div>
      </div>
    </div>
  )
}

export default MarketPlace
