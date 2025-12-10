import { ApexOptions } from 'apexcharts'
import ReactApexChart from 'react-apexcharts'

const Portfolio = () => {
  const chartData: ApexOptions = {
    series: [44, 55, 41, 17, 15],
    chart: {
      type: 'donut',
      height: 350
    },
    fill: {
      colors: ['#5D69F4', '#2C7BE5', '#FFC861', '#FF6161', '#775DD0']
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            value: {
              fontSize: '28px',
              fontWeight: 600,
              offsetY: 2
            },
            total: {
              show: true,
              label: 'Total',
              fontSize: '20px',
              formatter: () => '$105145'
            }
          }
        }
      }
    },
    legend: {
      show: false
    },
    dataLabels: {
      style: {
        fontSize: '10px',
        fontWeight: 400
      }
    }
  }
  return (
    <div className="col-span-12 xxl:col-span-4 white-box overflow-hidden">
      <h4 className="bb-dashed-n30">My Portfolio</h4>
      <ReactApexChart options={chartData} height={350} series={chartData.series} type="donut" />
      <div className="space-y-5 xxl:space-y-8 mt-4 xxl:mt-6">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-14 rounded-lg border border-primary-100 bg-primary-50/5 f-center">
              <img src="/images/btc.png" width="40" alt="" />
            </div>
            <div>
              <p className="font-medium l-text mb-2">Bitcoin</p>
              <div className="flex items-center gap-2">
                <span className="block size-2 rounded-full bg-primary-300"></span>
                <span className="s-text">BTC</span>
              </div>
            </div>
          </div>
          <div className="text-end">
            <p className="mb-2 s-text">BTC 0.00584875</p>
            <p className="text-primary-300 text-sm">$19,405.12</p>
          </div>
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-14 rounded-lg border border-primary-100 bg-primary-50/5 f-center">
              <img src="/images/eth.png" width="40" alt="" />
            </div>
            <div>
              <p className="font-medium l-text mb-2">Ethereum</p>
              <div className="flex items-center gap-2">
                <span className="block size-2 rounded-full bg-primary-300"></span>
                <span className="s-text">ETH</span>
              </div>
            </div>
          </div>
          <div className="text-end">
            <p className="mb-2 s-text">BTC 0.00584875</p>
            <p className="text-primary-300 text-sm">$19,405.12</p>
          </div>
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-14 rounded-lg border border-primary-100 bg-primary-50/5 f-center">
              <img src="/images/ltc.png" width="40" alt="" />
            </div>
            <div>
              <p className="font-medium l-text mb-2">Litcoin</p>
              <div className="flex items-center gap-2">
                <span className="block size-2 rounded-full bg-primary-300"></span>
                <span className="s-text">LTC</span>
              </div>
            </div>
          </div>
          <div className="text-end">
            <p className="mb-2 s-text">BTC 0.00584875</p>
            <p className="text-primary-300 text-sm">$19,405.12</p>
          </div>
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-14 rounded-lg border border-primary-100 bg-primary-50/5 f-center">
              <img src="/images/ada.png" width="40" alt="" />
            </div>
            <div>
              <p className="font-medium l-text mb-2">Cardano</p>
              <div className="flex items-center gap-2">
                <span className="block size-2 rounded-full bg-primary-300"></span>
                <span className="s-text">ADA</span>
              </div>
            </div>
          </div>
          <div className="text-end">
            <p className="mb-2 s-text">BTC 0.00584875</p>
            <p className="text-primary-300 text-sm">$19,405.12</p>
          </div>
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-14 rounded-lg border border-primary-100 bg-primary-50/5 f-center">
              <img src="/images/usdt.png" width="40" alt="" />
            </div>
            <div>
              <p className="font-medium l-text mb-2">Tether</p>
              <div className="flex items-center gap-2">
                <span className="block size-2 rounded-full bg-primary-300"></span>
                <span className="s-text">USDT</span>
              </div>
            </div>
          </div>
          <div className="text-end">
            <p className="mb-2 s-text">BTC 0.00584875</p>
            <p className="text-primary-300 text-sm">$19,405.12</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Portfolio
