import BuySell from '@/components/dashboards/crypto/BuySell'
import MarketGraph from '@/components/dashboards/crypto/MarketGraph'
import MyCurrencies from '@/components/dashboards/crypto/MyCurrencies'
import Portfolio from '@/components/dashboards/crypto/Portfolio'
import QuickTransfer from '@/components/dashboards/crypto/QuickTransfer'
import Stats from '@/components/dashboards/crypto/Stats'
const Crypto = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      {/* <!-- statistics --> */}
      <Stats />

      <div className="col-span-12 xxl:col-span-8 space-y-4 xxl:space-y-6">
        <MarketGraph />

        <div className="gap-4 lg:gap-6 grid grid-cols-2">
          <div className="col-span-2 md:col-span-1 white-box flex justify-between items-end gap-4 xxxl:gap-6">
            <div className="flex items-start gap-4">
              <div className="f-center rounded-lg size-12 xxl:size-14 bg-primary-5 border border-neutral-30 dark:border-neutral-500 text-primary-300">
                <i className="las la-wallet text-3xl"></i>
              </div>
              <div>
                <p className="m-text mb-4">Total Balance</p>
                <h3 className="mb-4">$45,717.25</h3>
              </div>
            </div>
            <span className="rounded-full py-2 px-4 bg-primary-5 text-primary-300 flex items-center gap-1">
              <i className="las la-arrow-up"></i>
              75.8%
            </span>
          </div>
          <div className="col-span-2 md:col-span-1 white-box flex justify-between items-end gap-4 xxxl:gap-6">
            <div className="flex items-start gap-4">
              <div className="f-center rounded-lg size-12 xxl:size-14 bg-primary-5 border border-neutral-30 dark:border-neutral-500 text-primary-300">
                <i className="las la-coins text-3xl"></i>
              </div>
              <div>
                <p className="m-text mb-4">Total Investment</p>
                <h3 className="mb-4">$921.12</h3>
              </div>
            </div>
            <span className="rounded-full py-2 px-4 bg-primary-5 text-primary-300 flex items-center gap-1">
              <i className="las la-arrow-up"></i>
              75.8%
            </span>
          </div>
          <div className="col-span-2 md:col-span-1 white-box flex justify-between items-end gap-4 xxxl:gap-6">
            <div className="flex items-start gap-4">
              <div className="f-center rounded-lg size-12 xxl:size-14 bg-primary-5 border border-neutral-30 dark:border-neutral-500 text-primary-300">
                <i className="las la-exchange-alt text-3xl"></i>
              </div>
              <div>
                <p className="m-text mb-4">Total Change</p>
                <h3 className="mb-4">$3,645.12</h3>
              </div>
            </div>
            <span className="rounded-full py-2 px-4 bg-primary-5 text-primary-300 flex items-center gap-1">
              <i className="las la-arrow-up"></i>
              75.8%
            </span>
          </div>
          <div className="col-span-2 md:col-span-1 white-box flex justify-between items-end gap-4 xxxl:gap-6">
            <div className="flex items-start gap-4">
              <div className="f-center rounded-lg size-12 xxl:size-14 bg-primary-5 border border-neutral-30 dark:border-neutral-500 text-primary-300">
                <i className="las la-money-bill-alt text-3xl"></i>
              </div>
              <div>
                <p className="m-text mb-4">Day Change</p>
                <h3 className="mb-4">$12.25</h3>
              </div>
            </div>
            <span className="rounded-full py-2 px-4 bg-primary-5 text-primary-300 flex items-center gap-1">
              <i className="las la-arrow-up"></i>
              75.8%
            </span>
          </div>
        </div>
      </div>

      {/* <!-- my portfolio --> */}
      <Portfolio />

      {/* <!-- my currencies --> */}
      <MyCurrencies />

      {/* <!-- buy sell --> */}
      <BuySell />

      {/* <!-- top performers --> */}
      <div className="col-span-12 lg:col-span-6 xxxl:col-span-4 white-box">
        <h4 className="bb-dashed-n30">Top Performers</h4>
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
      {/* <!-- Recent Activity --> */}
      <div className="col-span-12 lg:col-span-6 xxxl:col-span-4 white-box">
        <h4 className="bb-dashed-n30">Recent Activity</h4>
        <div className="space-y-5 xxl:space-y-8 mt-4 xxl:mt-6">
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full border border-neutral-30 bg-neutral-20 f-center text-xl text-primary-300">
                <i className="las la-arrow-circle-down"></i>
              </div>
              <div>
                <p className="font-medium l-text mb-2">Bought Bitcoin</p>
                <div className="flex items-center gap-2">
                  <span className="block size-2 rounded-full bg-primary-300"></span>
                  <span className="s-text"> Visa Debit Card ***6</span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <p className="mb-2 m-text">+0.04025745 BTC</p>
              <p className="text-primary-300 text-sm">+878.52 USD</p>
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full border border-neutral-30 bg-neutral-20 f-center text-xl text-warning-300">
                <i className="las la-paper-plane"></i>
              </div>
              <div>
                <p className="font-medium l-text mb-2">Sent Ethereum</p>
                <div className="flex items-center gap-2">
                  <span className="block size-2 rounded-full bg-warning-300"></span>
                  <span className="s-text">Sofia Cunha</span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <p className="mb-2 m-text">+0.04025745 BTC</p>
              <p className="text-sm">+878.52 USD</p>
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full border border-neutral-30 bg-neutral-20 f-center text-xl text-error-300">
                <i className="las la-arrow-circle-up"></i>
              </div>
              <div>
                <p className="font-medium l-text mb-2">Sell Dash</p>
                <div className="flex items-center gap-2">
                  <span className="block size-2 rounded-full bg-primary-300"></span>
                  <span className="s-text"> Visa Debit Card ***6</span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <p className="mb-2 m-text">+0.04025745 BTC</p>
              <p className="text-sm">+878.52 USD</p>
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full border border-neutral-30 bg-neutral-20 f-center text-xl text-error-300">
                <i className="las la-arrow-circle-up"></i>
              </div>
              <div>
                <p className="font-medium l-text mb-2">Sell Dogecoin</p>
                <div className="flex items-center gap-2">
                  <span className="block size-2 rounded-full bg-primary-300"></span>
                  <span className="s-text">www.demo.com</span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <p className="mb-2 m-text">+0.04025745 BTC</p>
              <p className="text-primary-300 text-sm">+878.52 USD</p>
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full border border-neutral-30 bg-neutral-20 f-center text-xl text-success-300">
                <i className="las la-arrow-circle-down"></i>
              </div>
              <div>
                <p className="font-medium l-text mb-2">Bought Litcoin</p>
                <div className="flex items-center gap-2">
                  <span className="block size-2 rounded-full bg-warning-300"></span>
                  <span className="s-text">Payment via Wallet</span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <p className="mb-2 m-text">+0.04025745 BTC</p>
              <p className="text-sm">+878.52 USD</p>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Quick Transfer --> */}
      <QuickTransfer />
    </div>
  )
}

export default Crypto
