import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
import { Link } from 'react-router-dom'

const NavigationBar = () => {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [submenu, setSubmenu] = useState('')
  const [classes, setClasses] = useState({
    gap: 'gap-1',
    icon: 'text-2xl',
    radius: 'rounded-xl',
    role: 'admin',
    itemHeight: 'h-12',
    subHeight: 'h-10',
    subheader: false
  })

  const resetMenu = () => {
    setClasses({ gap: 'gap-1', icon: 'text-2xl', radius: 'rounded-xl', role: 'admin', itemHeight: 'h-12', subHeight: 'h-10', subheader: false })
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Navigation Bar" items={['Components', 'Navigation Bar']} />

      {/* Navigation Bar */}

      <section className="white-box">
        <div className="flex flex-col gap-4 xxl:gap-6">
          {/* <!-- Nav basic --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Nav Basic</h4>
            {/* <!-- basic nav --> */}
            <nav className="rounded-xl shadow-xl py-3 bg-neutral-0 dark:bg-neutral-904 px-8 xl:px-10 flex justify-between items-center">
              <button onClick={() => setMobileMenu(!mobileMenu)} className="text-neutral-700 dark:text-neutral-10">
                <i className="las la-bars text-2xl"></i>
              </button>

              <ul className="flex items-center gap-4 xxl:gap-6 font-medium max-md:hidden">
                <li>
                  <a className="py-3 inline-flex" href="#">
                    Home
                  </a>
                </li>
                <li>
                  <a className="py-3 inline-flex" href="#">
                    About Us
                  </a>
                </li>
                <li>
                  <a className="py-3 inline-flex" href="#">
                    Service
                  </a>
                </li>
                <li>
                  <a className="py-3 inline-flex" href="#">
                    Project
                  </a>
                </li>
                <li className="relative group/1">
                  <button className="text-sm">
                    Pages <i className="las la-plus group-hover/1:hidden"></i>
                    <i className="las la-minus hidden group-hover/1:inline-block"></i>
                  </button>
                  <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/1:visible scale-0 origin-top-left group-hover/1:scale-100 duration-300 top-[120%] z-20 left-0 p-2 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                    <li>
                      <a href="#" className="inline-flex py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5 w-full">
                        Page 1
                      </a>
                    </li>
                    <li className="relative group/2">
                      <button className="flex justify-between text-sm items-center w-full py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5">
                        Page 2 <i className="las la-plus group-hover/2:hidden"></i>
                        <i className="las la-minus hidden group-hover/2:inline-block"></i>
                      </button>
                      <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/2:visible scale-0 origin-top-left group-hover/2:scale-100 duration-300 top-0 z-20 left-full p-3 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                        <li>
                          <a href="#" className="py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full inline-flex">
                            Page 2.1
                          </a>
                        </li>
                        <li>
                          <a href="#" className="py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full inline-flex">
                            Page 2.2
                          </a>
                        </li>
                        <li className="relative group/3">
                          <button className="flex text-sm justify-between items-center w-full py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300">
                            Page 2.3 <i className="las la-plus group-hover/3:hidden"></i>
                            <i className="las la-minus hidden group-hover/3:inline-block"></i>
                          </button>
                          <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/3:visible scale-0 origin-top-left group-hover/3:scale-100 duration-300 top-0 z-20 right-full p-3 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                            <li>
                              <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                Page 2.3.1
                              </a>
                            </li>
                            <li>
                              <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                Page 2.3.2
                              </a>
                            </li>
                            <li>
                              <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                Page 2.3.3
                              </a>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="#" className="inline-flex py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5 w-full">
                        Page 3
                      </a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a className="py-3 inline-flex" href="#">
                    Blog
                  </a>
                </li>
                <li>
                  <a className="py-3 inline-flex" href="#">
                    Contact Us
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          {/* <!-- Nav Horizontal --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Nav Horizontal</h4>
            <nav className="rounded-xl shadow-xl py-3 bg-neutral-0 dark:bg-neutral-904 px-8 xl:px-10">
              <button className="lg:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
                <i className="las la-bars text-2xl"></i>
              </button>
              <ul className="flex items-center justify-center gap-4 xxl:gap-6 font-medium py-3 max-lg:hidden">
                <li>
                  <a href="#">
                    <i className="las la-home text-xl"></i> Landing
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="lab la-servicestack text-xl"></i> Services
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="las la-briefcase text-xl"></i> Case Studies
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="las la-user-cog text-xl"></i> About
                  </a>
                </li>
                <li className="relative group/1">
                  <button className="text-sm">
                    <i className="las la-newspaper text-lg"></i> Blog <i className="las la-plus group-hover/1:hidden"></i>
                    <i className="las la-minus hidden group-hover/1:inline-block"></i>
                  </button>
                  <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/1:visible scale-0 origin-top-left group-hover/1:scale-100 duration-300 top-[120%] z-20 left-0 p-2 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                    <li>
                      <a href="#" className="inline-flex py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5 w-full">
                        Page 1
                      </a>
                    </li>
                    <li className="relative group/2">
                      <button className="flex justify-between text-sm items-center w-full py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5">
                        Page 2 <i className="las la-plus group-hover/2:hidden"></i>
                        <i className="las la-minus hidden group-hover/2:inline-block"></i>
                      </button>
                      <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/2:visible scale-0 origin-top-left group-hover/2:scale-100 duration-300 top-0 z-20 left-full p-3 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                        <li>
                          <a href="#" className="py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full inline-flex">
                            Page 2.1
                          </a>
                        </li>
                        <li>
                          <a href="#" className="py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full inline-flex">
                            Page 2.2
                          </a>
                        </li>
                        <li className="relative group/3">
                          <button className="flex justify-between text-sm items-center w-full py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300">
                            Page 2.3 <i className="las la-plus group-hover/3:hidden"></i>
                            <i className="las la-minus hidden group-hover/3:inline-block"></i>
                          </button>
                          <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/3:visible scale-0 origin-top-left group-hover/3:scale-100 duration-300 top-0 z-20 left-full p-3 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                            <li>
                              <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                Page 2.3.1
                              </a>
                            </li>
                            <li>
                              <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                Page 2.3.2
                              </a>
                            </li>
                            <li>
                              <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                Page 2.3.3
                              </a>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="#" className="inline-flex py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5 w-full">
                        Page 3
                      </a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">
                    <i className="las la-phone-volume text-xl"></i> Contact
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="las la-layer-group text-xl"></i> Label
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="flex flex-wrap gap-4 lg:gap-6">
            {/* <!-- nav mini --> */}
            <div className="n20-box max-w-[203px]">
              <h4 className="bb-dashed-n40">Nav Mini</h4>
              {/* <!-- basic nav --> */}
              <nav className="rounded-xl shadow-xl py-3 bg-neutral-0 dark:bg-neutral-904 px-4 xl:px-6">
                <ul className="flex flex-col items-center justify-center gap-4 xxl:gap-6 font-medium py-3 text-center">
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-home text-2xl text-primary-300"></i> Landing
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-piggy-bank text-2xl text-primary-300"></i> Services
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-credit-card text-2xl text-primary-300"></i> Case Studies
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-newspaper text-2xl text-primary-300"></i> Blog
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-user-cog text-2xl text-primary-300"></i> About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-coins text-2xl text-primary-300"></i> Projects
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-bar-chart text-2xl text-primary-300"></i> Pricing Plan
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-question-circle text-2xl text-primary-300"></i> FAQs
                    </a>
                  </li>

                  <li className="relative group/1">
                    <button className="text-xs">
                      <span className="flex items-center gap-1">
                        <i className="las la-clipboard-list text-2xl text-primary-300"></i> <i className="las la-angle-down"></i>
                      </span>
                      Blog
                    </button>
                    <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/1:visible scale-0 origin-top-left group-hover/1:scale-100 duration-300 top-0 z-20 left-full p-2 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                      <li>
                        <a href="#" className="inline-flex py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5 w-full">
                          Page 1
                        </a>
                      </li>
                      <li className="relative group/2">
                        <button className="flex text-sm justify-between items-center w-full py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5">
                          Page 2 <i className="las la-plus group-hover/2:hidden"></i>
                          <i className="las la-minus hidden group-hover/2:inline-block"></i>
                        </button>
                        <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/2:visible scale-0 origin-top-left group-hover/2:scale-100 duration-300 top-0 z-20 left-full p-3 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                          <li>
                            <a href="#" className="py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full inline-flex">
                              Page 2.1
                            </a>
                          </li>
                          <li>
                            <a href="#" className="py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full inline-flex">
                              Page 2.2
                            </a>
                          </li>
                          <li className="relative group/3">
                            <button className="flex text-sm justify-between items-center w-full py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300">
                              Page 2.3 <i className="las la-plus group-hover/3:hidden"></i>
                              <i className="las la-minus hidden group-hover/3:inline-block"></i>
                            </button>
                            <ul className="absolute invisible border border-neutral-30 dark:border-neutral-600 group-hover/3:visible scale-0 origin-top-left group-hover/3:scale-100 duration-300 top-0 z-20 left-full p-3 rounded-md bg-neutral-0 dark:bg-neutral-904 min-w-[130px] shadow-xl">
                              <li>
                                <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                  Page 2.3.1
                                </a>
                              </li>
                              <li>
                                <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                  Page 2.3.2
                                </a>
                              </li>
                              <li>
                                <a href="#" className="inline-flex py-1 px-1.5 rounded-md hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 w-full">
                                  Page 2.3.3
                                </a>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <a href="#" className="inline-flex py-1 hover:bg-neutral-20 dark:hover:bg-neutral-500 duration-300 rounded-md px-1.5 w-full">
                          Page 3
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs">
                      <i className="las la-phone-volume text-2xl text-primary-300"></i> Contact Us
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* <!-- nav vertical --> */}
            <div className="n20-box w-full max-w-[380px]">
              <h4 className="bb-dashed-n40">Nav Vertical</h4>
              {/* <!-- basic nav --> */}
              <nav className="rounded-xl shadow-xl py-3 bg-neutral-0 dark:bg-neutral-904 px-4 xl:px-8">
                <ul className={cn('flex flex-col font-medium py-3', classes.gap)}>
                  {!classes.subheader && (
                    <li>
                      <p className="text-neutral-500 mb-2 dark:text-neutral-50 text-sm">Marketing</p>
                    </li>
                  )}
                  {classes.role == 'admin' && (
                    <li>
                      <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                        <span className="flex items-center gap-2">
                          <i className={cn('las group-hover:text-neutral-0 la-home text-primary-300', classes.icon)}></i> Landing
                        </span>
                      </a>
                    </li>
                  )}
                  <li>
                    <button onClick={() => setSubmenu((prev) => (prev === 'services' ? '' : 'services'))} className={cn('flex py-3 w-full px-4 xl:px-6 items-center group justify-between hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight, submenu == 'services' && 'bg-primary-300 text-neutral-0')}>
                      <span className="flex shrink-0 items-center gap-2">
                        <i className={cn('group-hover:text-neutral-0 shrink-0 las la-piggy-bank text-primary-300', classes.icon, submenu == 'services' && '!text-neutral-0')}></i> Services
                      </span>{' '}
                      <i className="las la-angle-down"></i>
                    </button>
                    <AnimateHeight height={submenu == 'services' ? 'auto' : 0}>
                      <ul className="flex flex-col pl-4">
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Service 01
                          </a>
                        </li>
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Service 02
                          </a>
                        </li>
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Service 03
                          </a>
                        </li>
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Service 04
                          </a>
                        </li>
                      </ul>
                    </AnimateHeight>
                  </li>
                  <li>
                    <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                      <span className="flex items-center gap-2">
                        <i className={cn('las group-hover:text-neutral-0 la-credit-card text-primary-300', classes.icon)}></i> Case Studies
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                      <span className="flex items-center gap-2">
                        <i className={cn('las group-hover:text-neutral-0 la-newspaper text-primary-300', classes.icon)}></i> Blog
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                      <span className="flex items-center gap-2">
                        <i className={cn('las group-hover:text-neutral-0 la-user-cog text-primary-300', classes.icon)}></i> About Us
                      </span>
                    </a>
                  </li>
                  <li>
                    <button onClick={() => setSubmenu((prev) => (prev === 'projects' ? '' : 'projects'))} className={cn('flex py-3 w-full px-4 xl:px-6 items-center group justify-between hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight, submenu == 'projects' && 'bg-primary-300 text-neutral-0')}>
                      <span className="flex shrink-0 items-center gap-2">
                        <i className={cn('group-hover:text-neutral-0 shrink-0 las la-coins text-primary-300', classes.icon, submenu == 'projects' && '!text-neutral-0')}></i> Projects
                      </span>{' '}
                      <i className="las la-angle-down"></i>
                    </button>
                    <AnimateHeight height={submenu == 'projects' ? 'auto' : 0}>
                      <ul className="flex flex-col pl-4">
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Project 01
                          </a>
                        </li>
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Project 02
                          </a>
                        </li>
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Project 03
                          </a>
                        </li>
                        <li>
                          <a href="#" className={cn('py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2', classes.subHeight)}>
                            <span>•</span> Project 04
                          </a>
                        </li>
                      </ul>
                    </AnimateHeight>
                  </li>
                  {!classes.subheader && (
                    <li>
                      <p className="text-neutral-500 my-2 dark:text-neutral-50 text-sm">Travel</p>
                    </li>
                  )}
                  <li>
                    <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                      <span className="flex items-center gap-2">
                        <i className={cn('las group-hover:text-neutral-0 la-chart-bar text-primary-300', classes.icon)}></i> Pricing Plan
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                      <span className="flex items-center gap-2">
                        <i className={cn('las group-hover:text-neutral-0 la-question-circle text-primary-300', classes.icon)}></i> FAQs
                      </span>
                    </a>
                  </li>
                  <li>
                    <button onClick={() => setSubmenu((prev) => (prev === 'pages' ? '' : 'pages'))} className={cn('flex py-3 w-full px-4 xl:px-6 items-center group justify-between hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight, submenu == 'pages' && 'bg-primary-300 text-neutral-0')}>
                      <span className="flex shrink-0 items-center gap-2">
                        <i className={cn('group-hover:text-neutral-0 shrink-0 las la-clipboard-list text-primary-300', classes.icon, submenu == 'pages' && '!text-neutral-0')}></i> Pages
                      </span>{' '}
                      <i className="las la-angle-down"></i>
                    </button>
                    <AnimateHeight duration={300} height={submenu === 'pages' ? 'auto' : 0}>
                      <ul className="flex flex-col pl-4">
                        <li>
                          <a href="#" className="py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2">
                            <span>•</span> Page 01
                          </a>
                        </li>
                        <li>
                          <a href="#" className="py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2">
                            <span>•</span> Page 02
                          </a>
                        </li>
                        <li>
                          <a href="#" className="py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2">
                            <span>•</span> Page 03
                          </a>
                        </li>
                        <li>
                          <a href="#" className="py-3 px-6 duration-300 hover:text-primary-300 inline-flex items-center gap-2">
                            <span>•</span> Page 04
                          </a>
                        </li>
                      </ul>
                    </AnimateHeight>
                  </li>
                  <li>
                    <a href="#" className={cn('flex py-3 px-4 xl:px-6 group items-center hover:bg-primary-300 hover:text-neutral-0 duration-300', classes.radius, classes.itemHeight)}>
                      <span className="flex items-center gap-2">
                        <i className={cn('las group-hover:text-neutral-0 la-phone-volume text-primary-300', classes.icon)}></i> Contact Us
                      </span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* <!-- control panel --> */}
            <div className="n20-box w-full max-w-[380px]">
              <div className="border-b border-dashed border-neutral-40 flex items-center justify-between dark:border-neutral-400 mb-5 pb-5">
                <h4>Control Panel</h4>
                <button onClick={() => resetMenu()} className="size-12 rounded-full hover:bg-neutral-30 duration-300 dark:hover:bg-neutral-500 flex items-center justify-center">
                  <i className="las la-redo-alt text-xl"></i>
                </button>
              </div>
              {/* <!-- basic nav --> */}
              <nav className="rounded-xl shadow-xl py-3 bg-neutral-0 dark:bg-neutral-904 px-4 xl:px-8">
                <p className="l-text font-medium mb-3">Gap</p>
                <div className="bg-neutral-20 dark:bg-neutral-500 border border-neutral-30 dark:border-neutral-600 rounded-lg p-2 flex justify-center mb-6">
                  {[
                    { title: 4, gap: 'gap-1' },
                    { title: 8, gap: 'gap-2' },
                    { title: 16, gap: 'gap-3' },
                    { title: 24, gap: 'gap-4' },
                    { title: 40, gap: 'gap-5' }
                  ].map(({ title, gap }) => (
                    <button onClick={() => setClasses({ ...classes, gap })} className={cn('size-10 border xl:size-12 rounded-lg flex items-center justify-center', classes.gap == gap ? 'bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-600' : 'border-neutral-20 dark:border-neutral-500')}>
                      {title}
                    </button>
                  ))}
                </div>
                <p className="l-text font-medium mb-3">Icon</p>
                <div className="bg-neutral-20 dark:bg-neutral-500 border border-neutral-30 dark:border-neutral-600 rounded-lg p-2 flex justify-center mb-6">
                  {[
                    { title: 0, icon: 'hidden' },
                    { title: 8, icon: 'text-lg' },
                    { title: 16, icon: 'text-xl' },
                    { title: 32, icon: 'text-2xl' },
                    { title: 40, icon: 'text-3xl' }
                  ].map(({ title, icon }) => (
                    <button onClick={() => setClasses({ ...classes, icon })} className={cn('size-10 border xl:size-12 rounded-lg flex items-center justify-center', classes.icon == icon ? 'bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-600' : 'border-neutral-20 dark:border-neutral-500')}>
                      {title}
                    </button>
                  ))}
                </div>
                <p className="l-text font-medium mb-3">Radius</p>
                <div className="bg-neutral-20 dark:bg-neutral-500 border border-neutral-30 dark:border-neutral-600 rounded-lg p-2 flex justify-center mb-6">
                  {[
                    { title: 0, radius: 'rounded-none' },
                    { title: 8, radius: 'rounded-lg' },
                    { title: 12, radius: 'rounded-xl' },
                    { title: 16, radius: 'rounded-2xl' },
                    { title: 24, radius: 'rounded-3xl' }
                  ].map(({ title, radius }) => (
                    <button onClick={() => setClasses({ ...classes, radius })} className={cn('size-10 border xl:size-12 rounded-lg flex items-center justify-center', classes.radius == radius ? 'bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-600' : 'border-neutral-20 dark:border-neutral-500')}>
                      {title}
                    </button>
                  ))}
                </div>
                <p className="l-text font-medium mb-3">Role</p>
                <div className="bg-neutral-20 dark:bg-neutral-500 border border-neutral-30 dark:border-neutral-600 rounded-lg p-2 flex gap-2 justify-center mb-6">
                  {['admin', 'user'].map((role) => (
                    <button onClick={() => setClasses({ ...classes, role })} className={cn(' border px-3 py-1.5 rounded-lg flex items-center justify-center', classes.role == role ? 'bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-600' : 'border-neutral-20 dark:border-neutral-500')}>
                      {role}
                    </button>
                  ))}
                </div>

                {/* <!-- item root height --> */}

                <p className="l-text font-medium mb-3">Item Root Height</p>
                <div className="bg-neutral-20 dark:bg-neutral-500 border border-neutral-30 dark:border-neutral-600 rounded-lg p-2 flex justify-center mb-6">
                  {[
                    { title: 10, itemHeight: 'h-10' },
                    { title: 12, itemHeight: 'h-12' },
                    { title: 14, itemHeight: 'h-14' },
                    { title: 16, itemHeight: 'h-16' },
                    { title: 20, itemHeight: 'h-20' }
                  ].map(({ title, itemHeight }) => (
                    <button onClick={() => setClasses({ ...classes, itemHeight })} className={cn('size-10 border xl:size-12 rounded-lg flex items-center justify-center', classes.itemHeight == itemHeight ? 'bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-600' : 'border-neutral-20 dark:border-neutral-500')}>
                      {title}
                    </button>
                  ))}
                </div>

                {/* <!-- item sub height --> */}
                <p className="l-text font-medium mb-3">Item Sub Height</p>
                <div className="bg-neutral-20 dark:bg-neutral-500 border border-neutral-30 dark:border-neutral-600 rounded-lg p-2 flex justify-center mb-6">
                  {[
                    { title: 8, subHeight: 'h-8' },
                    { title: 10, subHeight: 'h-10' },
                    { title: 12, subHeight: 'h-12' },
                    { title: 14, subHeight: 'h-14' },
                    { title: 16, subHeight: 'h-16' }
                  ].map(({ title, subHeight }) => (
                    <button onClick={() => setClasses({ ...classes, subHeight })} className={cn('size-10 border xl:size-12 rounded-lg flex items-center justify-center', classes.subHeight == subHeight ? 'bg-neutral-0 dark:bg-neutral-904 border-neutral-30 dark:border-neutral-600' : 'border-neutral-20 dark:border-neutral-500')}>
                      {title}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-6">
                  {/* <!-- subheader --> */}
                  <label htmlFor="switch15" className="switch flex justify-start">
                    <input id="switch15" type="checkbox" onChange={(e) => setClasses({ ...classes, subheader: e.target.checked })} />
                    <span className="inner primary"></span>
                    Hidden Subheader
                  </label>
                </div>
              </nav>
            </div>
          </div>

          {mobileMenu && <div onClick={() => setMobileMenu(false)} x-transition className="fixed inset-0 z-[21] bg-neutral-900/40 dark:bg-neutral-20/30"></div>}
          <div className={cn('fixed left-0 top-0 z-[22] h-full w-full max-w-[280px] bg-neutral-0 shadow-xl duration-300 dark:bg-neutral-900', mobileMenu ? 'translate-x-0' : '-translate-x-full')}>
            <div className="px-3">
              <h5 className="mb-5 pb-5 border-b border-dashed border-primary-50 px-6 xl:px-8 pt-6 lg:pt-8">Mobile Menu</h5>
              <ul className="flex h-full flex-col overflow-y-auto gap-1.5 pb-6 font-medium dark:text-neutral-10">
                <li>
                  <Link to="/" className="block px-3 py-2.5 rounded-lg duration-300 hover:bg-primary-300 hover:text-neutral-0">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about-us" className="block px-3 py-2.5 rounded-lg duration-300 hover:bg-primary-300 hover:text-neutral-0">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="block px-3 py-2.5 rounded-lg duration-300 hover:bg-primary-300 hover:text-neutral-0">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link to="/blog-list" className="block px-3 py-2.5 rounded-lg duration-300 hover:bg-primary-300 hover:text-neutral-0">
                    Blogs
                  </Link>
                </li>
                <li className="relative">
                  <button onClick={() => setSubmenu(submenu == 'user' ? '' : 'user')} className={cn('flex w-full items-center justify-between gap-2 hover:bg-primary-300 hover:text-neutral-0 duration-300 rounded-lg py-2.5 text-sm px-3', submenu == 'user' ? 'bg-primary-300 text-neutral-0' : '')}>
                    Pages
                    <i className={cn('duration-300', submenu == 'user' ? 'las la-minus rotate-180 text-neutral-0' : 'las la-plus')}></i>
                  </button>
                  <AnimateHeight height={submenu == 'user' ? 'auto' : 0}>
                    <ul className="mt-3 ltr:ml-6 rtl:mr-6 flex-col ltr:border-l rtl:border-r group-hover:flex border-primary-300" data-submenu="user">
                      <li>
                        <Link to="/pricing-plan" className="py-2.5 px-3 hover:text-primary-300 duration-300 inline-flex submenu-link-v">
                          Pricing
                        </Link>
                      </li>
                      <li>
                        <Link to="/payment" className="py-2.5 px-3 hover:text-primary-300 duration-300 inline-flex submenu-link-v">
                          Payment
                        </Link>
                      </li>
                      <li>
                        <Link to="/maintenance" className="py-2.5 px-3 hover:text-primary-300 duration-300 inline-flex submenu-link-v">
                          Maintanence
                        </Link>
                      </li>
                    </ul>
                  </AnimateHeight>
                </li>
                <li>
                  <Link to="/pricing-plan" className="block px-3 py-2.5 rounded-lg duration-300 hover:bg-primary-300 hover:text-neutral-0">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NavigationBar
