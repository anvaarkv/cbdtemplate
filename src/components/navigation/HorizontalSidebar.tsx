import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
const menuItems = [
  {
    id: 1,
    name: 'Dashboards',
    subMenu: [
      { id: 1.1, name: 'Crypto', link: '/' },
      { id: 1.2, name: 'NFT', link: '/nft' },
      { id: 1.3, name: 'Music', link: '/music' },
      { id: 1.4, name: 'App', link: '/app' },
      { id: 1.5, name: 'E-commerce', link: '/e-commerce' },
      { id: 1.6, name: 'Analytics', link: '/analytics' },
      { id: 1.7, name: 'Banking', link: '/banking' },
      { id: 1.8, name: 'Booking', link: '/booking' },
      { id: 1.9, name: 'File', link: '/file' }
    ]
  },
  {
    id: 2,
    name: 'User',
    subMenu: [
      { id: 2.1, name: 'Profile', link: '/user-profile' },
      { id: 2.2, name: 'Cards', link: '/user-cards' },
      { id: 2.3, name: 'List', link: '/user-list' },
      { id: 2.4, name: 'Create', link: '/create-user' },
      { id: 2.5, name: 'Edit', link: '/edit-user' },
      { id: 2.6, name: 'Account', link: '/user-account' }
    ]
  },
  {
    id: 3,
    name: 'Product',
    subMenu: [
      { id: 3.1, name: 'List', link: '/product-list' },
      { id: 3.2, name: 'Details', link: '/product-details' },
      { id: 3.3, name: 'Create', link: '/create-product' },
      { id: 3.4, name: 'Edit', link: '/edit-product' },
      { id: 3.5, name: 'Manage Review', link: '/manage-review' },
      { id: 3.6, name: 'Referrals', link: '/referrals' }
    ]
  },
  {
    id: 4,
    name: 'Order',
    subMenu: [
      { id: 4.1, name: 'List', link: '/order-list' },
      { id: 4.2, name: 'Details', link: '/order-details' }
    ]
  },
  {
    id: 5,
    name: 'Invoice',
    subMenu: [
      { id: 5.1, name: 'List', link: '/invoice-list' },
      { id: 5.2, name: 'Details', link: '/invoice-details' },
      { id: 5.3, name: 'Create', link: '/create-invoice' },
      { id: 5.4, name: 'Edit', link: '/edit-invoice' }
    ]
  },
  {
    id: 6,
    name: 'Blog',
    subMenu: [
      { id: 6.1, name: 'List', link: '/blog-list' },
      { id: 6.2, name: 'Details', link: '/blog-details' },
      { id: 6.3, name: 'Create', link: '/create-blog' },
      { id: 6.4, name: 'Edit', link: '/edit-blog' }
    ]
  },
  {
    id: 7,
    name: 'Job',
    subMenu: [
      { id: 7.1, name: 'List', link: '/job-list' },
      { id: 7.2, name: 'Details', link: '/job-details' },
      { id: 7.3, name: 'Create', link: '/create-job' },
      { id: 7.4, name: 'Edit', link: '/edit-job' }
    ]
  },
  {
    id: 8,
    name: 'Tour',
    subMenu: [
      { id: 8.1, name: 'List', link: '/tour-list' },
      { id: 8.2, name: 'Details', link: '/tour-details' },
      { id: 8.3, name: 'Create', link: '/create-tour' },
      { id: 8.4, name: 'Edit', link: '/edit-tour' }
    ]
  },
  {
    id: 9,
    name: 'Others',
    subMenu: [
      { id: 9.1, name: 'File Manager', link: '/file-manager' },
      { id: 9.2, name: 'Mail', link: '/mail' },
      { id: 9.3, name: 'Chat', link: '/chat' },
      { id: 9.4, name: 'Calendar', link: '/calendar' },
      { id: 9.5, name: 'Kanban', link: '/kanban' },
      { id: 9.6, name: 'Roles', link: '/roles' },
      { id: 9.7, name: 'Permissions', link: '/permissions' }
    ]
  },
  {
    id: 11,
    name: 'Pages',
    subMenu: [
      { id: 11.1, name: 'About', link: '/about-us' },
      { id: 11.2, name: 'Contact', link: '/contact-us' },
      { id: 11.3, name: 'FAQ', link: '/faqs' },
      { id: 11.4, name: 'Pricing Plan', link: '/pricing-plan' },
      { id: 11.5, name: 'Payment', link: '/payment' },
      { id: 11.6, name: 'Maintenance', link: '/maintenance' },
      { id: 11.7, name: 'Coming Soon', link: '/coming-soon' },
      { id: 11.8, name: '403 Error', link: '/403' },
      { id: 11.9, name: '404 Error', link: '/404' },
      { id: 11.1, name: '500 Error', link: '/500' },
      { id: 11.11, name: 'Sign In', link: '/login' },
      { id: 11.12, name: 'Sign In Two', link: '/login-modern' },
      { id: 11.13, name: 'Sign Up', link: '/sign-up' },
      { id: 11.14, name: 'Sign Up Two', link: '/sign-up-modern' },
      { id: 11.15, name: 'Forgot Password', link: '/forgot-password' },
      { id: 11.16, name: 'Forgot Password Two', link: '/forgot-password-modern' },
      { id: 11.17, name: 'Verify Email', link: '/verify-email' },
      { id: 11.18, name: 'Verify Email Two', link: '/verify-email-modern' },
      { id: 11.19, name: 'New Password', link: '/new-password' },
      { id: 11.2, name: 'New Password Two', link: '/new-password-modern' }
    ]
  },
  {
    id: 12,
    name: 'Components',
    subMenu: [
      { id: 12.1, name: 'Alert', link: '/alert' },
      { id: 12.2, name: 'Accordion', link: '/accordion' },
      { id: 12.3, name: 'Avatar', link: '/avatar' },
      { id: 12.4, name: 'Badge', link: '/badge' },
      { id: 12.5, name: 'BreadCrumbs', link: '/breadcrumbs' },
      { id: 12.6, name: 'Buttons', link: '/buttons' },
      { id: 12.7, name: 'Chip', link: '/chip' },
      { id: 12.8, name: 'Copy to clipboard', link: '/copy-to-clipboard' },
      { id: 12.9, name: 'Image', link: '/image' },
      { id: 12.1, name: 'Label', link: '/label' },
      { id: 12.11, name: 'List', link: '/list' },
      { id: 12.12, name: 'Modal', link: '/dialog' },
      { id: 12.13, name: 'Menu', link: '/menu' },
      { id: 12.14, name: 'Mega Menu', link: '/mega-menu' },
      { id: 12.15, name: 'Navigation Bar', link: '/navigation-bar' },
      { id: 12.16, name: 'Organization Chart', link: '/organization-chart' },
      { id: 12.17, name: 'Pagination', link: '/pagination' },
      { id: 12.18, name: 'Popover', link: '/popover' },
      { id: 12.19, name: 'Progress', link: '/progress' },
      { id: 12.2, name: 'Rating', link: '/rating' },
      { id: 12.21, name: 'Stepper', link: '/stepper' },
      { id: 12.22, name: 'Tabs', link: '/tabs' },
      { id: 12.23, name: 'Timeline', link: '/timeline' },
      { id: 12.24, name: 'Transfer List', link: '/transfer-list' },
      { id: 12.25, name: 'Scroll', link: '/scroll' },
      { id: 12.26, name: 'Scroll Progress', link: '/scroll-progress' },
      { id: 12.27, name: 'Text Max Line', link: '/text-max-line' }
    ]
  },
  {
    id: 11,
    name: 'Maps',
    link: '/maps'
  }
]
const HorizontalSidebar = () => {
  const { pathname } = useLocation()
  const isActive = (subMenu: { id: number; name: string; link: string }[]) => {
    return subMenu && subMenu.some((item) => item.link === pathname)
  }
  const { layout } = useLayout()
  if (layout !== 'horizontal') return null
  return (
    <nav className="fixed z-[9] px-4 top-0 left-0 right-0 w-full mx-auto bg-neutral-0 dark:bg-neutral-904 mt-[60px] md:mt-[66px]">
      <div className="max-w-[1704px] mx-auto">
        <ul className="flex gap-5 items-center">
          {menuItems.map(({ id, name, link, subMenu }) => (
            <React.Fragment key={id}>
              {link ? (
                <Link to={link} className={cn('inline-flex py-3 text-sm font-medium', pathname == link && 'text-primary-300')}>
                  {name}
                </Link>
              ) : (
                <li className="relative group">
                  <button className={cn('inline-flex py-3 text-sm font-medium items-center gap-2', isActive(subMenu!) && 'text-primary-300')}>
                    {name} <i className="las la-plus group-hover:hidden text-lg"></i>
                    <i className="las la-minus hidden text-lg group-hover:inline-block"></i>
                  </button>
                  <ul className="absolute invisible group-hover:visible translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 top-full z-10 left-0 w-[180px] max-h-[300px] overflow-y-auto p-1.5 rounded-lg shadow-[rgba(100,100,111,0.2)_0px_7px_29px_0px] text-sm duration-300 bg-neutral-0 dark:bg-neutral-904">
                    {subMenu &&
                      subMenu.map(({ id, name, link }) => (
                        <li key={id}>
                          <Link to={link} className={cn('py-1.5 px-2 rounded-md hover:bg-primary-50 hover:text-primary-300 duration-300 block', pathname == link && 'text-primary-300 bg-primary-50')}>
                            {name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </li>
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default HorizontalSidebar
