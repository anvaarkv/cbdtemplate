import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
import { Link } from 'react-router-dom'

const MegaMenu = () => {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [submenu, setSubmenu] = useState('')
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Mega Menu" items={['Components', 'Mega Menu']} />

      {/* Mega Menu */}
      <section className="white-box">
        <nav className="bg-neutral-0 dark:bg-neutral-904 shadow-lg max-md:py-5">
          <div className="relative flex flex-wrap gap-4 justify-between items-center container">
            <h3>Menu Horizontal</h3>
            <ul className="flex items-center gap-4 font-medium text-neutral-700 dark:text-neutral-10 max-md:hidden xxl:gap-6">
              <li className="group">
                <button className="inline-block py-6 xxl:py-8">
                  Item 01 <i className="las la-plus group-hover:hidden"></i>
                  <i className="las la-minus hidden group-hover:inline-block"></i>
                </button>
                <div className="invisible absolute left-0 top-full z-20 w-full translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5 flex flex-col gap-10 lg:gap-14">
                    <div className="relative flex w-full flex-wrap justify-between gap-5">
                      <div className="flex flex-col gap-4 relative z-10">
                        <h6 className="font-semibold">Other Machinery &amp; Parts</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Engines &amp; Gears
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Bearings &amp; Pumps
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Valves &amp; Motors
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Belts &amp; Chains
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Shafts &amp; Pulleys
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Couplings &amp; Hydraulics
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Pneumatics &amp; Actuators
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Filters &amp; Seals
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Springs &amp; Hoses
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Fans &amp; Clutches
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Bearings &amp; Pumps
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4 relative z-10">
                        <div className="flex flex-col gap-4">
                          <h6 className="font-semibold">Plastic &amp; Woodworking</h6>
                          <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                            <li>
                              <a href="#" className="text-xs">
                                Polyethylene (PE)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Polypropylene (PP)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Polyvinyl chloride (PVC)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Polycarbonate (PC)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                PET (Polyethylene terephthalate)
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div className="flex flex-col gap-4">
                          <h6 className="font-semibold">Machine Tools</h6>
                          <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                            <li>
                              <a href="#" className="text-xs">
                                Lumber (e.g., pine, oak, maple)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Particleboard
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Wood glue
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Power tools (e.g., table saws, drills)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Sandpaper
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="flex flex-col gap-4 relative z-10">
                        <h6 className="font-semibold">Construction Machinery</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Excavators &amp; Bulldozers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Loaders (front-end loaders)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Backhoes &amp; Skid steer loaders
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Dump trucks &amp; Forklifts
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Concrete mixers &amp; Pavers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Rollers (compactors)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Graders &amp; Trenchers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Jackhammers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Scaffolding &amp; Wheel loaders
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Asphalt pavers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Concrete pumps
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4 relative z-10">
                        <h6 className="font-semibold">Agriculture Machinery</h6>
                        <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Tractors &amp; Plows
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Seeders &amp; Cultivators
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Sprayers &amp; Balers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Irrigation equipment
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Mowers &amp; Spreaders
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Tillers &amp; Threshers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Planters &amp; Grain carts
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Bale wrappers &amp; Windrowers
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Grain dryers &amp; Grain augers
                            </a>
                          </li>
                        </ul>
                      </div>

                      {/* <!-- gradient shape 1 --> */}
                      <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                      <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                      {/* <!-- gradient shape 1 --> */}
                    </div>
                  </div>
                </div>
              </li>
              <li className="group">
                <button className="inline-block py-6 xxl:py-8">
                  Item 02 <i className="las la-plus group-hover:hidden"></i>
                  <i className="las la-minus hidden group-hover:inline-block"></i>
                </button>
                <div className="invisible absolute left-0 top-full z-20 w-full translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="relative flex w-full flex-wrap justify-between gap-5 overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5">
                    <div className="flex flex-col gap-4 relative z-10">
                      <h6 className="font-semibold">Other Machinery &amp; Parts</h6>
                      <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                        <li>
                          <a href="#" className="text-xs">
                            Engines &amp; Gears
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Valves &amp; Motors
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Belts &amp; Chains
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Shafts &amp; Pulleys
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Couplings &amp; Hydraulics
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Pneumatics &amp; Actuators
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Filters &amp; Seals
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Springs &amp; Hoses
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Fans &amp; Clutches
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col gap-4 relative z-10">
                      <div className="flex flex-col gap-4">
                        <h6 className="font-semibold">Plastic &amp; Woodworking</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Polyethylene (PE)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Polypropylene (PP)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Polyvinyl chloride (PVC)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Polycarbonate (PC)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              PET (Polyethylene terephthalate)
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4">
                        <h6 className="font-semibold">Machine Tools</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Lumber (e.g., pine, oak, maple)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Particleboard
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Wood glue
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Power tools (e.g., table saws, drills)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Sandpaper
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4 relative z-10">
                      <h6 className="font-semibold">Construction Machinery</h6>
                      <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                        <li>
                          <a href="#" className="text-xs">
                            Excavators &amp; Bulldozers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Loaders (front-end loaders)
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Backhoes &amp; Skid steer loaders
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Dump trucks &amp; Forklifts
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Concrete mixers &amp; Pavers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Rollers (compactors)
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Graders &amp; Trenchers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Jackhammers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Scaffolding &amp; Wheel loaders
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Asphalt pavers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Concrete pumps
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col gap-4 relative z-10">
                      <h6 className="font-semibold">Agriculture Machinery</h6>
                      <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80">
                        <li>
                          <a href="#" className="text-xs">
                            Tractors &amp; Plows
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Seeders &amp; Cultivators
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Sprayers &amp; Balers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Irrigation equipment
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Mowers &amp; Spreaders
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Tillers &amp; Threshers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Planters &amp; Grain carts
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bale wrappers &amp; Windrowers
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Grain dryers &amp; Grain augers
                          </a>
                        </li>
                      </ul>
                    </div>

                    {/* <!-- gradient shape 1 --> */}
                    <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                    <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                    {/* <!-- gradient shape 1 --> */}
                  </div>
                </div>
              </li>
              <li className="group">
                <button className="inline-block py-6 xxl:py-8">
                  Item 03 <i className="las la-plus group-hover:hidden"></i>
                  <i className="las la-minus hidden group-hover:inline-block"></i>
                </button>
                <div className="invisible absolute ltr:right-0 rtl:left-0 top-full z-20 w-[300px] translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="relative flex w-full flex-wrap justify-between gap-5 overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5">
                    <div className="flex flex-col gap-4 relative z-10">
                      <h6 className="font-semibold">Other Machinery &amp; Parts</h6>
                      <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                        <li>
                          <a href="#" className="text-xs">
                            Engines &amp; Gears
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Valves &amp; Motors
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Belts &amp; Chains
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Shafts &amp; Pulleys
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Couplings &amp; Hydraulics
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Pneumatics &amp; Actuators
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Filters &amp; Seals
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Springs &amp; Hoses
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Fans &amp; Clutches
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                      </ul>
                    </div>

                    {/* <!-- gradient shape 1 --> */}
                    <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                    <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                    {/* <!-- gradient shape 1 --> */}
                  </div>
                </div>
              </li>
              <li>
                <a href="#" className="inline-block py-6 xxl:py-8">
                  Item 4
                </a>
              </li>
            </ul>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden bg-neutral-700 px-6 py-3 rounded-xl text-neutral-0 flex gap-3">
              <i className="las la-bars text-xl"></i>
              Menu Mobile
            </button>
          </div>
        </nav>
        <div className="py-10 xl:py-14  max-md:hidden">
          <button onClick={() => setMobileMenu(!mobileMenu)} className="bg-neutral-700 px-6 py-2.5 rounded-xl text-neutral-0 flex gap-3">
            <i className="las la-bars text-xl"></i>
            Menu Mobile
          </button>
        </div>
        {mobileMenu && <div onClick={() => setMobileMenu(false)} x-transition className="fixed inset-0 z-[21] bg-neutral-900/40 dark:bg-neutral-900/80"></div>}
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

        {/* <!-- menu vertical --> */}
        <div className="grid grid-cols-12 gap-3 xxl:gap-6 pb-14 lg:pb-28 max-md:pt-10">
          <div className="p-3 sm:p-4 md:p-6 xl:p-8 rounded-xl border border-neutral-30 dark:border-neutral-500 col-span-12 xl:col-span-3 relative">
            <h4 className="mb-6">Menu Vertical</h4>
            <ul className="flex flex-col font-medium text-neutral-700 dark:text-neutral-10">
              <li className="group">
                <button className="flex justify-between items-center py-3 w-full">
                  <span className="flex items-center gap-2">
                    <span>
                      <i className="las la-home text-2xl text-primary-300"></i>
                    </span>
                    <span>Item 01</span>
                  </span>
                  <i className="las la-plus group-hover:hidden"></i>
                  <i className="las la-minus hidden group-hover:inline-block"></i>
                </button>
                <div className="invisible xl:absolute ltr:left-full rtl:right-full top-8 max-xl:hidden max-xl:group-hover:block z-[15] xl:w-[650px] translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5 flex flex-col gap-10 lg:gap-14">
                    <div className="relative flex w-full flex-wrap justify-between gap-5">
                      <div className="flex flex-col gap-4 relative z-10">
                        <h6 className="font-semibold">Other Machinery &amp; Parts</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Engines &amp; Gears
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Bearings &amp; Pumps
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Valves &amp; Motors
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Belts &amp; Chains
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Shafts &amp; Pulleys
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Couplings &amp; Hydraulics
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Pneumatics &amp; Actuators
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Filters &amp; Seals
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Springs &amp; Hoses
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Fans &amp; Clutches
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Bearings &amp; Pumps
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4 relative z-10">
                        <div className="flex flex-col gap-4">
                          <h6 className="font-semibold">Plastic &amp; Woodworking</h6>
                          <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                            <li>
                              <a href="#" className="text-xs">
                                Polyethylene (PE)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Polypropylene (PP)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Polyvinyl chloride (PVC)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Polycarbonate (PC)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                PET (Polyethylene terephthalate)
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div className="flex flex-col gap-4">
                          <h6 className="font-semibold">Machine Tools</h6>
                          <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                            <li>
                              <a href="#" className="text-xs">
                                Lumber (e.g., pine, oak, maple)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Particleboard
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Wood glue
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Power tools (e.g., table saws, drills)
                              </a>
                            </li>
                            <li>
                              <a href="#" className="text-xs">
                                Sandpaper
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* <!-- gradient shape 1 --> */}
                      <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                      <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                      {/* <!-- gradient shape 1 --> */}
                    </div>
                  </div>
                </div>
              </li>
              <li className="group">
                <button className="flex justify-between items-center py-3 w-full">
                  <span className="flex items-center gap-2">
                    <span>
                      <i className="las la-piggy-bank text-2xl text-primary-300"></i>
                    </span>
                    <span>Item 02</span>
                  </span>
                  <i className="las la-plus group-hover:hidden"></i>
                  <i className="las la-minus hidden group-hover:inline-block"></i>
                </button>
                <div className="invisible xl:absolute max-xl:hidden max-xl:group-hover:block ltr:left-full rtl:right-full top-8 z-[15] xl:w-[650px] translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="relative flex w-full flex-wrap justify-between gap-5 overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5">
                    <div className="flex flex-col gap-4 relative z-10">
                      <h6 className="font-semibold">Other Machinery &amp; Parts</h6>
                      <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                        <li>
                          <a href="#" className="text-xs">
                            Engines &amp; Gears
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Valves &amp; Motors
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Belts &amp; Chains
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Shafts &amp; Pulleys
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Couplings &amp; Hydraulics
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Pneumatics &amp; Actuators
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Filters &amp; Seals
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Springs &amp; Hoses
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Fans &amp; Clutches
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col gap-4 relative z-10">
                      <div className="flex flex-col gap-4">
                        <h6 className="font-semibold">Plastic &amp; Woodworking</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Polyethylene (PE)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Polypropylene (PP)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Polyvinyl chloride (PVC)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Polycarbonate (PC)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              PET (Polyethylene terephthalate)
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4">
                        <h6 className="font-semibold">Machine Tools</h6>
                        <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                          <li>
                            <a href="#" className="text-xs">
                              Lumber (e.g., pine, oak, maple)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Particleboard
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Wood glue
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Power tools (e.g., table saws, drills)
                            </a>
                          </li>
                          <li>
                            <a href="#" className="text-xs">
                              Sandpaper
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* <!-- gradient shape 1 --> */}
                    <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                    <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                    {/* <!-- gradient shape 1 --> */}
                  </div>
                </div>
              </li>
              <li className="group">
                <button className="flex justify-between items-center py-3 w-full">
                  <span className="flex items-center gap-2">
                    <span>
                      <i className="las la-credit-card text-2xl text-primary-300"></i>
                    </span>
                    <span>Item 03</span>
                  </span>
                  <i className="las la-plus group-hover:hidden"></i>
                  <i className="las la-minus hidden group-hover:inline-block"></i>
                </button>
                <div className="invisible xl:absolute max-xl:hidden max-xl:group-hover:block ltr:left-full rtl:right-full top-8 z-[15] w-[300px] translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="relative flex w-full flex-wrap justify-between gap-5 overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5">
                    <div className="flex flex-col gap-4 relative z-10">
                      <h6 className="font-semibold">Other Machinery &amp; Parts</h6>
                      <ul className="flex flex-col gap-2 text-neutral-100 dark:text-neutral-80">
                        <li>
                          <a href="#" className="text-xs">
                            Engines &amp; Gears
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Valves &amp; Motors
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Belts &amp; Chains
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Shafts &amp; Pulleys
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Couplings &amp; Hydraulics
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Pneumatics &amp; Actuators
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Filters &amp; Seals
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Springs &amp; Hoses
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Fans &amp; Clutches
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-xs">
                            Bearings &amp; Pumps
                          </a>
                        </li>
                      </ul>
                    </div>

                    {/* <!-- gradient shape 1 --> */}
                    <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                    <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                    {/* <!-- gradient shape 1 --> */}
                  </div>
                </div>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 py-3">
                  <i className="las la-exchange-alt text-2xl text-primary-300"></i>
                  <span>Item 04</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-xl col-span-12 xl:col-span-9">
            <img src="./assets/images/carousel/thumb-1.png" className="h-full object-cover object-center rounded-xl" alt="" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default MegaMenu
