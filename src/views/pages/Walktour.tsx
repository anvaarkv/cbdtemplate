import BreadCrumb from '@/components/shared/BreadCrumb'
import ProgressBar from '@/components/shared/ProgressBar'
import { cn } from '@/utils/cn'
import { useEffect } from 'react'
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride'
import { useSetState } from 'react-use'
interface State {
  run: boolean
  steps: Step[]
}
const metrics = [
  { title: 'Total Profit', value: '$8,374(20.%)', bgColor: 'bg-success-300', width: 'w-[20%]' },
  { title: 'Total Income', value: '$8,374(80.%)', bgColor: 'bg-secondary-300', width: 'w-[80%]' },
  { title: 'Total Expenses', value: '$8,374(80.%)', bgColor: 'bg-warning-300', width: 'w-[66%]' }
]
const WalkTour = () => {
  const [{ run, steps }, setState] = useSetState<State>({
    run: false,
    steps: [
      {
        title: 'Step 01',
        disableBeacon: true,
        placement: 'right',
        offset: 10,
        content: (
          <div>
            <p className="mb-3 text-neutral-700">Awesome, you're officially registered.</p>
            <p className="mb-3">Here's a tour of our application to get you started.</p>
            <p className="text-xs opacity-50">Use the arrow keys or click next to continue.</p>
          </div>
        ),
        target: '.walkhero'
      },
      {
        title: 'Step 02',
        content: (
          <div className="mb-3">
            <p className="mb-6">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <img src="/images/carousel/thumb-4.png" className="rounded-xl w-full max-w-sm" alt="" />
          </div>
        ),
        placement: 'left',
        target: '.walkproducts'
      },
      {
        title: 'Step 03',
        content: (
          <div className="mb-3">
            <p className="mb-6">Weekly magic on your inbox</p>
            <div className="form-input">
              <input type="email" id="email" className="dark:!text-neutral-0" placeholder="Enter Email" />
              <label htmlFor="email" className="dark:!text-neutral-0">
                Enter Email
              </label>
            </div>
          </div>
        ),
        target: '.walktotalbalance'
      },
      {
        title: 'Step 04',
        content: (
          <div>
            <p className="mb-6">Lorem ipsum dolor sit amet consectetur. Sed porttitor neque</p>
            <div className="p-3 sm:p-4 md:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 flex flex-col divide-y divide-neutral-30 dark:divide-neutral-500">
              <div className="flex justify-between items-center pb-4">
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-20">
                  <i className="las la-wifi text-2xl"></i>
                  <span className="m-text">Wi-Fi</span>
                </div>
                <label htmlFor="switch14" className="switch flex justify-center">
                  <input id="switch14" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                </label>
              </div>
              <div className="flex justify-between items-center py-4">
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-20">
                  <i className="lab la-bluetooth-b text-2xl"></i>
                  <span className="m-text">Bluetooth</span>
                </div>
                <label htmlFor="switch1" className="switch flex justify-center">
                  <input id="switch1" type="checkbox" />
                  <span className="inner primary"></span>
                </label>
              </div>
              <div className="flex justify-between items-center py-4">
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-20">
                  <i className="las la-headphones-alt text-2xl"></i>
                  <span className="m-text">Airbuds</span>
                </div>
                <label htmlFor="switch2" className="switch flex justify-center">
                  <input id="switch2" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                </label>
              </div>
              <div className="flex justify-between items-center pt-4">
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-20">
                  <i className="las la-stopwatch text-2xl"></i>
                  <span className="m-text">Alarm</span>
                </div>
                <label htmlFor="switch3" className="switch flex justify-center">
                  <input id="switch3" type="checkbox" />
                  <span className="inner primary"></span>
                </label>
              </div>
            </div>
          </div>
        ),
        target: '.walkyearlysales'
      },
      {
        title: 'Step 05',
        content: (
          <div className="mb-3">
            <p className="m-text mb-6">Lorem ipsum dolor sit amet consectetur. Sed porttitor neque</p>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <img src="/images/carousel/basic-1.png" className="rounded-md w-" alt="" />
              </div>
              <div className="col-span-1">
                <img src="/images/carousel/basic-2.png" className="rounded-md w-" alt="" />
              </div>
              <div className="col-span-1">
                <img src="/images/carousel/basic-3.png" className="rounded-md w-" alt="" />
              </div>
              <div className="col-span-1">
                <img src="/images/carousel/basic-4.png" className="rounded-md w-" alt="" />
              </div>
              <div className="col-span-1">
                <img src="/images/carousel/basic-2.png" className="rounded-md w-" alt="" />
              </div>
              <div className="col-span-1">
                <img src="/images/carousel/basic-1.png" className="rounded-md w-" alt="" />
              </div>
            </div>
          </div>
        ),
        target: '#walkLatestProducts'
      }
    ]
  })

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data

    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED]

    if (finishedStatuses.includes(status)) {
      setState({ steps, run: false })
    }
  }

  useEffect(() => {
    setState({ steps, run: true })
  }, [])

  return (
    <div className="space-y-4 xxl:space-y-6">
      <Joyride callback={handleJoyrideCallback} continuous run={run} scrollToFirstStep showProgress showSkipButton steps={steps} />
      <BreadCrumb title="Walktour" items={['Pages', 'Walktour']} />

      <div className={cn('white-box')}>
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 md:col-span-7 xl:col-span-8 grid gap-4 lg:gap-6 walkhero">
            <div className="rounded-xl overflow-hidden p-3 md:p-6 xxl:py-[45px] xxl:pl-14 bg-cover flex max-sm:flex-wrap items-center bg-success-300/10 relative" style={{ backgroundImage: 'url(/images/walktour-hero-bg.png)' }}>
              <div className="size-[192px] rounded-full opacity-30 blur-[100px] bg-warning-300 absolute -bottom-10 -right-10"></div>
              <div>
                <h2 className="mb-3 xxl:mb-6 leading-tight">Congratulations Arlene McCoy</h2>
                <p className="mb-6 xl:mb-8">Best seller of the month You have done 57.6% more sales today.</p>
                <a href="#" className="btn-primary">
                  Go Now
                </a>
              </div>
              <img src="/images/walktour-hero.png" alt="" />
            </div>
          </div>
          <div dir="ltr" className="col-span-12 md:col-span-5 xl:col-span-4 walkproducts">
            <div className="swiper product-slider relative rounded-xl">
              <div className="swiper-wrapper rounded-xl max-md:max-h-[300px]">
                <div className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent">
                  <img src="/images/product-1.png" className="w-full rounded-xl object-cover object-center h-full" alt="" />
                  <div className="absolute bottom-0 z-[3] p-3 xl:p-6">
                    <span className="py-2 inline-flex px-4 rounded-3xl bg-secondary-75 text-secondary-500 font-medium">New</span>
                    <h3 className="text-white mt-4 mb-6 xl:mb-8">Smart Home Device</h3>
                    <a href="#" className="btn-primary">
                      Buy Now
                    </a>
                  </div>
                </div>
                <div className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent">
                  <img src="/images/product-2.png" className="w-full rounded-xl object-cover object-center h-full" alt="" />
                  <div className="absolute bottom-0 z-[3] p-3 xl:p-6">
                    <span className="py-2 inline-flex px-4 rounded-3xl bg-secondary-75 text-secondary-500 font-medium">New</span>
                    <h3 className="text-white mt-4 mb-6 xl:mb-8">Colorful Sneaker Purple</h3>
                    <a href="#" className="btn-primary">
                      Buy Now
                    </a>
                  </div>
                </div>
                <div className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent">
                  <img src="/images/product-3.png" className="w-full rounded-xl object-cover object-center h-full" alt="" />
                  <div className="absolute bottom-0 z-[3] p-3 xl:p-6">
                    <span className="py-2 inline-flex px-4 rounded-3xl bg-secondary-75 text-secondary-500 font-medium">New</span>
                    <h3 className="text-white mt-4 mb-6 xl:mb-8">Levitating Handbag</h3>
                    <a href="#" className="btn-primary">
                      Buy Now
                    </a>
                  </div>
                </div>
                <div className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent">
                  <img src="/images/product-4.png" className="w-full rounded-xl object-cover object-center h-full" alt="" />
                  <div className="absolute bottom-0 z-[3] p-3 xl:p-6">
                    <span className="py-2 inline-flex px-4 rounded-3xl bg-secondary-75 text-secondary-500 font-medium">New</span>
                    <h3 className="text-white mt-4 mb-6 xl:mb-8">Smart Home Device</h3>
                    <a href="#" className="btn-primary">
                      Buy Now
                    </a>
                  </div>
                </div>
                <div className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent">
                  <img src="/images/product-5.png" className="w-full rounded-xl object-cover object-center h-full" alt="" />
                  <div className="absolute bottom-0 z-[3] p-3 xl:p-6">
                    <span className="py-2 inline-flex px-4 rounded-3xl bg-secondary-75 text-secondary-500 font-medium">New</span>
                    <h3 className="text-white mt-4 mb-6 xl:mb-8">Modern Headphones</h3>
                    <a href="#" className="btn-primary">
                      Buy Now
                    </a>
                  </div>
                </div>
              </div>
              <div className="product-pagination"></div>
            </div>
          </div>
          <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
            <div className="col-span-12 md:col-span-6 lg:col-span-4">
              <div className="white-box">
                <p className="m-text mb-4 pb-4 border-b border-dashed border-primary-75 font-medium">Product Sold</p>
                <div className="flex justify-between gap-1">
                  <div>
                    <h4 className="mb-3">2.5k</h4>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center justify-center size-6 rounded-full bg-primary-50 dark:bg-neutral-903 text-primary-300">
                          <i className="las la-arrow-up"></i>
                        </span>
                        <span className="m-text font-medium">+2.6%</span>
                      </div>
                      <p className="max-sm:hidden">than last week</p>
                    </div>
                  </div>
                  <div className="product-chart"></div>
                </div>
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 walktotalbalance">
              <div className="white-box">
                <p className="m-text mb-4 pb-4 border-b border-dashed border-primary-75 font-medium">Product Sold</p>
                <div className="flex justify-between gap-1">
                  <div>
                    <h4 className="mb-3">2.5k</h4>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center justify-center size-6 rounded-full bg-primary-50 dark:bg-neutral-903 text-primary-300">
                          <i className="las la-arrow-up"></i>
                        </span>
                        <span className="m-text font-medium">+2.6%</span>
                      </div>
                      <p className="max-sm:hidden">than last week</p>
                    </div>
                  </div>
                  <div className="product-chart"></div>
                </div>
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4">
              <div className="white-box">
                <p className="m-text mb-4 pb-4 border-b border-dashed border-primary-75 font-medium">Product Sold</p>
                <div className="flex justify-between gap-1">
                  <div>
                    <h4 className="mb-3">2.5k</h4>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center justify-center size-6 rounded-full bg-primary-50 dark:bg-neutral-903 text-primary-300">
                          <i className="las la-arrow-up"></i>
                        </span>
                        <span className="m-text font-medium">+2.6%</span>
                      </div>
                      <p className="max-sm:hidden">than last week</p>
                    </div>
                  </div>
                  <div className="product-chart"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-8 white-box walkyearlysales">
            <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center gap-3 sm:justify-between items-center">
              <div>
                <h4>Yearly Sales</h4>
                <p className="m-text mt-2">(+43%) than last year</p>
              </div>
              <div className="flex items-center gap-3">
                <span>Sort By : </span>
                <select name="sort" className="nc-select n20">
                  <option value="day">Last 15 Days</option>
                  <option value="week">Last 1 Month</option>
                  <option value="year">Last 6 Month</option>
                </select>
              </div>
            </div>
            <div x-ref="yearlySale"></div>
          </div>
          <div className="col-span-12 xl:col-span-4 white-box">
            <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Sale By Person</h4>
            <div x-ref="donutChart"></div>
          </div>

          <div className="col-span-12 xl:col-span-8 white-box">
            <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Sales Overview</h4>
            <div className="flex flex-col gap-4 lg:gap-6">
              {metrics.map((metric, index) => (
                <ProgressBar key={index} {...metric} />
              ))}
            </div>
          </div>

          <div className="col-span-12 xl:col-span-4 white-box">
            <p className="m-text font-medium mb-2">Current Balance</p>
            <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">$236,254.00</h4>
            <ul className="flex flex-col gap-2 mb-6 lg:mb-8">
              <li className="flex justify-between items-center">
                <span className="m-text">Order Total</span> <span className="m-text font-medium">$234,256</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="m-text">Earning</span> <span className="m-text font-medium">$145,456</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="m-text">Refunded</span> <span className="m-text font-medium">$68,245</span>
              </li>
            </ul>
            <div className="flex justify-between gap-4 lg:gap-6">
              <a href="#" className="btn-primary w-full">
                Transfer
              </a>
              <a href="#" className="btn-warning w-full">
                Request
              </a>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-8 white-box">
            <div className="bb-dashed-n30 flex flex-col sm:flex-row justify-center gap-3 sm:justify-between items-center">
              <h4>Best Salesman</h4>
              <div className="flex items-center gap-3">
                <span>Sort By : </span>
                <select name="sort" className="nc-select n20">
                  <option value="day">Last 15 Days</option>
                  <option value="week">Last 1 Month</option>
                  <option value="year">Last 6 Month</option>
                </select>
              </div>
            </div>
            <div className="checkboxes-container overflow-x-auto">
              <table className="w-full whitespace-nowrap">
                <thead className="text-left">
                  <tr className="bg-neutral-20 dark:bg-neutral-903">
                    <th className="px-6 py-3 lg:py-5">Seller</th>
                    <th className="px-6 py-3 lg:py-5">Product</th>
                    <th className="px-6 py-3 lg:py-5">Country</th>
                    <th className="px-6 py-3 lg:py-5">Total</th>
                    <th className="px-6 py-3 lg:py-5">Rank</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-3 lg:py-5">
                      <div className="flex items-center gap-2">
                        <img src="/images/users/user-sm-1.png" className="rounded-full" alt="" />
                        <span>Guy Hawkins</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 lg:py-5">Headphone</td>
                    <td className="px-6 py-3 lg:py-5">
                      <img src="/images/flag/flag-sm-1.png" className="rounded-full" alt="" />
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span>$2,000</span>
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span className="py-2 px-5 rounded-3xl text-xs text-primary-300 bg-primary-50 border border-neutral-30 dark:border-neutral-500">Top 01</span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-3 lg:py-5">
                      <div className="flex items-center gap-2">
                        <img src="/images/users/user-sm-2.png" className="rounded-full" alt="" />
                        <span>Albert Flores</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 lg:py-5">Cell Phone</td>
                    <td className="px-6 py-3 lg:py-5">
                      <img src="/images/flag/flag-sm-2.png" className="rounded-full" alt="" />
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span>$8,000</span>
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span className="py-2 px-5 rounded-3xl text-xs text-secondary-300 bg-secondary-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 02</span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-3 lg:py-5">
                      <div className="flex items-center gap-2">
                        <img src="/images/users/user-sm-3.png" className="rounded-full" alt="" />
                        <span>Elenor Pena</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 lg:py-5">Earnings</td>
                    <td className="px-6 py-3 lg:py-5">
                      <img src="/images/flag/flag-sm-3.png" className="rounded-full" alt="" />
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span>$3,000</span>
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span className="py-2 px-5 rounded-3xl text-xs text-warning-300 bg-warning-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 03</span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-3 lg:py-5">
                      <div className="flex items-center gap-2">
                        <img src="/images/users/user-sm-4.png" className="rounded-full" alt="" />
                        <span>Ralph Edwards</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 lg:py-5">Headphone</td>
                    <td className="px-6 py-3 lg:py-5">
                      <img src="/images/flag/flag-sm-4.png" className="rounded-full" alt="" />
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span>$4,000</span>
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span className="py-2 px-5 rounded-3xl text-xs text-error-300 bg-error-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 04</span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-3 lg:py-5">
                      <div className="flex items-center gap-2">
                        <img src="/images/users/user-sm-5.png" className="rounded-full" alt="" />
                        <span>Arlene McCoy</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 lg:py-5">CAP</td>
                    <td className="px-6 py-3 lg:py-5">
                      <img src="/images/flag/flag-sm-5.png" className="rounded-full" alt="" />
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span>$5,000</span>
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span className="py-2 px-5 rounded-3xl text-xs text-info-300 bg-info-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 05</span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-3 lg:py-5">
                      <div className="flex items-center gap-2">
                        <img src="/images/users/user-sm-6.png" className="rounded-full" alt="" />
                        <span>Jerome Bell</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 lg:py-5">Branded Shoes</td>
                    <td className="px-6 py-3 lg:py-5">
                      <img src="/images/flag/flag-sm-6.png" className="rounded-full" alt="" />
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span>$2,000</span>
                    </td>
                    <td className="px-6 py-3 lg:py-5">
                      <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-50 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">Top 06</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4 sm:justify-between">
                <label htmlFor="switch" className="switch flex">
                  <input x-model="dense" id="switch" type="checkbox" />
                  <span className="inner primary"></span>
                  Dense
                </label>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:justify-between">
                  <div className="flex gap-4 items-center">
                    <p>Rows per page :</p>
                    <select name="rows" id="rows" className="bg-transparent dark:bg-neutral-904">
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-4">
                    <p>1-10 of 100</p>
                    <button>
                      <i className="las la-angle-left text-xl rtl:rotate-180"></i>
                    </button>{' '}
                    <button>
                      <i className="las la-angle-right text-xl rtl:rotate-180"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-4 white-box walklatestproducts">
            <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Latest Products</h4>
            <div className="flex flex-col gap-6 lg:gap-8">
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src="/images/product-1.png" className="size-10 sm:size-[60px] rounded" alt="" />
                  <div>
                    <p className="l-text font-medium mb-2">Colorful Sneaker</p>
                    <span className="s-text">$32.125</span>
                  </div>
                </div>
                <div className="flex">
                  <div>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-primary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-secondary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-info-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-warning-300 ltr:-ml-3 rtl:-mr-3"></span>
                  </div>
                  <p className="m-text font-medium">+3</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src="/images/product-2.png" className="size-10 sm:size-[60px] rounded" alt="" />
                  <div>
                    <p className="l-text font-medium mb-2">Levitating Handbag</p>
                    <span className="s-text">$32.125</span>
                  </div>
                </div>
                <div className="flex">
                  <div>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-primary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-secondary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-info-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-warning-300 ltr:-ml-3 rtl:-mr-3"></span>
                  </div>
                  <p className="m-text font-medium">+3</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src="/images/product-3.png" className="size-10 sm:size-[60px] rounded" alt="" />
                  <div>
                    <p className="l-text font-medium mb-2">Beuty Sunglass</p>
                    <span className="s-text">$32.125</span>
                  </div>
                </div>
                <div className="flex">
                  <div>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-primary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-secondary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-info-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-warning-300 ltr:-ml-3 rtl:-mr-3"></span>
                  </div>
                  <p className="m-text font-medium">+3</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src="/images/product-4.png" className="size-10 sm:size-[60px] rounded" alt="" />
                  <div>
                    <p className="l-text font-medium mb-2">Smart Home Device</p>
                    <span className="s-text">$32.125</span>
                  </div>
                </div>
                <div className="flex">
                  <div>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-primary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-secondary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-info-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-warning-300 ltr:-ml-3 rtl:-mr-3"></span>
                  </div>
                  <p className="m-text font-medium">+3</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src="/images/product-1.png" className="size-10 sm:size-[60px] rounded" alt="" />
                  <div>
                    <p className="l-text font-medium mb-2">Colorful Sneaker</p>
                    <span className="s-text">$32.125</span>
                  </div>
                </div>
                <div className="flex">
                  <div>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-primary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-secondary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-info-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-warning-300 ltr:-ml-3 rtl:-mr-3"></span>
                  </div>
                  <p className="m-text font-medium">+3</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src="/images/product-5.png" className="size-10 sm:size-[60px] rounded" alt="" />
                  <div>
                    <p className="l-text font-medium mb-2">Modern Headphone</p>
                    <span className="s-text">$32.125</span>
                  </div>
                </div>
                <div className="flex">
                  <div>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-primary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-secondary-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-info-300 ltr:-ml-3 rtl:-mr-3"></span>
                    <span className="size-4 sm:size-6 inline-block rounded-full border border-neutral-0 dark:border-neutral-904 bg-warning-300 ltr:-ml-3 rtl:-mr-3"></span>
                  </div>
                  <p className="m-text font-medium">+3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalkTour
