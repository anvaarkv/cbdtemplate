import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
import { Link } from 'react-router-dom'
import Customizer from '../Customizer'
import Logo from '../shared/Logo'

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false)
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)
  const [mobileMenuDropdown, setMobileMenuDropdown] = useState(false)
  const { changeTheme, theme } = useLayout()

  return (
    <header className={cn('sticky top-0 z-20 duration-300 bg-neutral-0 shadow dark:bg-neutral-904 xl:py-2')}>
      <div className="relative z-20 max-xl:py-3">
        <nav className="container relative flex items-center justify-between">
          <Logo />
          <ul className="flex items-center gap-4 xxl:gap-5 font-medium text-neutral-700 dark:text-neutral-10 max-lg:hidden">
            <li>
              <Link to="/" className="inline-block py-3 hover:text-primary-300 duration-300 xxl:py-6 menu">
                Home
              </Link>
            </li>
            <li>
              <Link to="/components" className="inline-block py-3 hover:text-primary-300 duration-300 xxl:py-6 menu">
                Components
              </Link>
            </li>
            <li className="group">
              <button className="inline-block py-3 hover:text-primary-300 duration-300 xxl:py-6 text-sm">
                Pages <i className="las la-plus group-hover:hidden"></i>
                <i className="las la-minus hidden group-hover:inline-block"></i>
              </button>
              <div className="invisible absolute left-0 top-full z-20 w-full translate-y-2 text-sm opacity-0 duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="relative flex w-full flex-wrap justify-between gap-5 overflow-hidden rounded-2xl bg-neutral-0 px-4 py-5 shadow-xl dark:bg-neutral-800 xxl:px-5">
                  <div className="flex flex-col gap-5 relative z-10">
                    <h5 className="text-sm font-semibold uppercase">other</h5>
                    <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                      <li>
                        <Link to="/about-us">About us</Link>
                      </li>
                      <li>
                        <Link to="/contact-us">Contact us</Link>
                      </li>
                      <li>
                        <Link to="/faqs">FAQs</Link>
                      </li>
                      <li>
                        <Link to="/pricing-plan">Pricing</Link>
                      </li>
                      <li>
                        <Link to="/payment">Payment</Link>
                      </li>
                      <li>
                        <Link to="/maintenance">Maintenance</Link>
                      </li>
                      <li>
                        <Link to="/coming-soon">Coming Soon</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-5 relative z-10">
                    <h5 className="text-sm font-semibold uppercase">concepts</h5>
                    <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                      <li>
                        <Link to="/shop">Shop</Link>
                      </li>
                      <li>
                        <Link to="/view-product">Product</Link>
                      </li>
                      <li>
                        <Link to="/checkout">Checkout</Link>
                      </li>
                      <li>
                        <Link to="/blogs">Posts</Link>
                      </li>
                      <li>
                        <Link to="/blog-details">Post</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-5 relative z-10">
                    <h5 className="text-sm font-semibold uppercase">other</h5>
                    <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                      <li>
                        <Link to="/login">Login</Link>
                      </li>
                      <li>
                        <Link to="/sign-up">Register</Link>
                      </li>
                      <li>
                        <Link to="/forgot-password">Forgot Password</Link>
                      </li>
                      <li>
                        <Link to="/new-password">New Password</Link>
                      </li>
                      <li>
                        <Link to="/verify-email">Verify</Link>
                      </li>
                      <li>
                        <Link to="/login-modern">Login (Modern)</Link>
                      </li>
                      <li>
                        <Link to="/sign-up-modern">Register (Modern)</Link>
                      </li>
                      <li>
                        <Link to="/forgot-password-modern">Forgot Password (Modern)</Link>
                      </li>
                      <li>
                        <Link to="/new-password-modern">New Password (Modern)</Link>
                      </li>
                      <li>
                        <Link to="/verify-email-modern">Verify (Modern)</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-5 relative z-10">
                    <h5 className="text-sm font-semibold uppercase">error</h5>
                    <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                      <li>
                        <Link to="/403">Page 403</Link>
                      </li>
                      <li>
                        <Link to="/404">Page 404</Link>
                      </li>
                      <li>
                        <Link to="/500">Page 500</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-5 relative z-10">
                    <h5 className="text-sm font-semibold uppercase">Dashboard</h5>
                    <Link to="/app" className="block rounded-xl bg-neutral-70 px-10 py-8 xl:px-16 xl:py-12">
                      <img width="380" height="285" src="/images/illustration_dashboard.png" alt="Dashboard illustration" />
                    </Link>
                  </div>
                  {/* <!-- gradient shape 1 --> */}
                  <div className="absolute z-[-1] right-0 top-0 h-[304px] w-[304px] rounded-full bg-error-400 opacity-[0.4] blur-[250px]"></div>
                  <div className="absolute z-[-1] bottom-0 left-0 h-[304px] w-[304px] rounded-full bg-info-400 opacity-[0.4] blur-[250px]"></div>
                  {/* <!-- gradient shape 1 --> */}
                </div>
              </div>
            </li>
            <li>
              <Link to="/app" className="inline-block py-2">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="inline-block py-3 hover:text-primary-300 duration-300 xxl:py-6 menu">
                About
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-3 text-neutral-500 dark:text-neutral-20 md:gap-4">
            {theme == 'light' ? (
              <button onClick={() => changeTheme('dark')} className={cn('flex size-10 items-center justify-center rounded-full border border-neutral-30 text-xl dark:border-neutral-500 bg-neutral-0 dark:bg-neutral-904')}>
                <i className="las la-moon"></i>
              </button>
            ) : (
              <button onClick={() => changeTheme('light')} className={cn('flex size-10 items-center justify-center rounded-full border border-neutral-30 text-xl dark:border-neutral-500 bg-neutral-0 dark:bg-neutral-904')}>
                <i className="las la-sun"></i>
              </button>
            )}
            <button onClick={() => setIsCustomizerOpen(true)} className={cn('flex animate-spin-slow size-10 items-center justify-center rounded-full border border-neutral-30 text-xl dark:border-neutral-500 bg-neutral-0 dark:bg-neutral-904')}>
              <i className="las la-cog"></i>
            </button>
            <Link to="login-modern" className="btn-primary-outlined max-sm:hidden">
              Login
            </Link>
            <Link to="sign-up-modern" className="btn-primary max-sm:hidden">
              Sign Up
            </Link>
            <button onClick={() => setMenuOpened(!menuOpened)} className="mobile-menu-btn flex items-center lg:hidden">
              <i className="las la-bars text-3xl"></i>
            </button>
          </div>
        </nav>
      </div>

      <div className={cn('fixed left-0 top-0 z-[22] h-full w-full max-w-[280px] bg-neutral-0 shadow-xl duration-300 dark:bg-neutral-900 lg:hidden', menuOpened ? 'translate-x-0' : '-translate-x-full')}>
        <div className="py-4">
          <Logo />
        </div>
        <ul className="flex h-full flex-col overflow-y-auto pb-28 font-medium dark:text-neutral-10">
          <li>
            <Link to="/" className="inline-block px-4 py-2">
              Home
            </Link>
          </li>
          <li>
            <Link to="/components" className="inline-block px-4 py-2">
              Components
            </Link>
          </li>
          <li>
            <button onClick={() => setMobileMenuDropdown(!mobileMenuDropdown)} className="flex w-full items-center text-sm justify-between px-4 py-2">
              Pages <i className="las la-plus text-xl"></i>
            </button>
            <AnimateHeight height={mobileMenuDropdown ? 'auto' : 0}>
              <div className="flex w-full flex-col justify-between gap-5 px-6 py-2 text-sm duration-500">
                <div className="flex flex-col gap-3">
                  <h5 className="text-xs font-semibold uppercase">other</h5>
                  <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                    <li>
                      <Link to="/about-us">About us</Link>
                    </li>
                    <li>
                      <Link to="/contact-us">Contact us</Link>
                    </li>
                    <li>
                      <Link to="/faqs">FAQs</Link>
                    </li>
                    <li>
                      <Link to="/pricing-plan">Pricing</Link>
                    </li>
                    <li>
                      <Link to="/payment">Payment</Link>
                    </li>
                    <li>
                      <Link to="/maintenance">Maintenance</Link>
                    </li>
                    <li>
                      <Link to="/coming-soon">Coming Soon</Link>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <h5 className="text-xs font-semibold uppercase">concepts</h5>
                  <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                    <li>
                      <Link to="/shop">Shop</Link>
                    </li>
                    <li>
                      <Link to="/view-product">Product</Link>
                    </li>
                    <li>
                      <Link to="/checkout">Checkout</Link>
                    </li>
                    <li>
                      <Link to="/blogs">Posts</Link>
                    </li>
                    <li>
                      <Link to="/blog-details">Post</Link>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <h5 className="text-xs font-semibold uppercase">other</h5>
                  <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                    <li>
                      <Link to="/login">Login</Link>
                    </li>
                    <li>
                      <Link to="/sign-up">Register</Link>
                    </li>
                    <li>
                      <Link to="/forgot-password">Forgot Password</Link>
                    </li>
                    <li>
                      <Link to="/new-password">New Password</Link>
                    </li>
                    <li>
                      <Link to="/verify-email">Verify</Link>
                    </li>
                    <li>
                      <Link to="/login-modern">Login (Modern)</Link>
                    </li>
                    <li>
                      <Link to="/sign-up-modern">Register (Modern)</Link>
                    </li>
                    <li>
                      <Link to="/forgot-password-modern">Forgot Password (Modern)</Link>
                    </li>
                    <li>
                      <Link to="/new-password-modern">New Password (Modern)</Link>
                    </li>
                    <li>
                      <Link to="/verify-email-modern">Verify (Modern)</Link>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <h5 className="text-xs font-semibold uppercase">error</h5>
                  <ul className="flex flex-col gap-3 text-neutral-100 dark:text-neutral-80 xxl:gap-5">
                    <li>
                      <Link to="/403">Page 403</Link>
                    </li>
                    <li>
                      <Link to="/404">Page 404</Link>
                    </li>
                    <li>
                      <Link to="/500">Page 500</Link>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <h5 className="text-xs font-semibold uppercase">Dashboard</h5>
                  <Link to="/app" className="block rounded-xl bg-neutral-70 px-10 py-8 xl:px-16 xl:py-12">
                    <img width="380" height="285" src="/images/illustration_dashboard.png" alt="Dashboard illustration" />
                  </Link>
                </div>
              </div>
            </AnimateHeight>
          </li>
          <li>
            <Link to="/app" className="inline-block py-2 px-4">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/about-us" className="inline-block px-4 py-2">
              About Us
            </Link>
          </li>
        </ul>
      </div>

      {menuOpened && <div onClick={() => setMenuOpened(false)} className="fixed inset-0 z-[21] bg-neutral-900 bg-opacity-40 lg:hidden"></div>}
      <Customizer setShowCustomizer={setIsCustomizerOpen} isCustomizerOpen={isCustomizerOpen} />
    </header>
  )
}

export default Header
