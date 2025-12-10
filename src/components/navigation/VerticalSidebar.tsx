import { sidebarData } from '@/data/sidebar'
import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import React, { useEffect, useState } from 'react'
import AnimateHeight from 'react-animate-height'
import { Link, useLocation } from 'react-router-dom'
import Logo from '../shared/Logo'

const VerticalSidebar = ({ sidebarIsOpen }: { sidebarIsOpen: boolean }) => {
  const [openedSubmenu, setOpenedSubmenu] = useState('')
  const { pathname } = useLocation()
  const { layout } = useLayout()

  useEffect(() => {
    // Find the submenu that contains the current path
    const currentSubmenu = sidebarData.flatMap((section) => section.items).find((item) => item.submenus?.some((submenu) => submenu.link === pathname))

    if (currentSubmenu) {
      setOpenedSubmenu(currentSubmenu.title)
    }
  }, [pathname])

  return (
    <aside className={cn('fixed top-0 z-[12] h-full w-[280px] bg-neutral-0 duration-300 dark:bg-neutral-904 ltr:left-0 rtl:right-0', sidebarIsOpen ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full', layout == 'vertical' ? 'block' : 'hidden', layout == 'horizontal' ? 'max-xl:block' : '')}>
      <div className="px-3 xxl:px-4 pt-3 sm:pt-4 bb-dashed-n30 !pb-3.5 !mb-0">
        <Logo />
      </div>
      <div className="overflow-y-auto h-full px-3 xxl:px-4 pb-6 custom-scrollbar-hovered pt-4 vertical-sidebar">
        {sidebarData.map(({ title, items }, index) => (
          <React.Fragment key={index}>
            <p className="text-xs font-semibold mb-3">{title}</p>
            <ul className="flex flex-col gap-2 bb-dashed-n30 xl:mb-5 xl:pb-5 text-sm font-medium">
              {items.map((item) => (
                <li key={item.id}>
                  {item?.link ? (
                    <Link to={item.link} className={cn('flex items-center gap-2.5 hover:bg-primary-50 duration-300 rounded-lg py-2 px-3 menu-link hover:text-primary-300', pathname == item.link && 'text-primary-300 bg-primary-50')}>
                      <i className={cn(item.icon, 'text-xl text-primary-300')}></i>
                      <span>{item.title}</span>
                    </Link>
                  ) : (
                    <>
                      <button onClick={() => setOpenedSubmenu((p) => (p == item.title ? '' : item.title))} className={cn('flex w-full items-center justify-between gap-2 hover:bg-primary-50 duration-300 rounded-lg p-2 xxl:px-3', openedSubmenu == item.title && 'bg-primary-50 text-primary-300')}>
                        <span className="flex items-center gap-2">
                          <i className={cn(item.icon, 'text-xl text-primary-300')}></i>
                          <span>{item.title}</span>
                        </span>
                        <i className={cn('text-lg duration-300', openedSubmenu == item.title ? 'las la-minus rotate-180 text-primary-300' : 'las la-plus')}></i>
                      </button>
                      <AnimateHeight height={item.title == openedSubmenu ? 'auto' : 0}>
                        <ul className="mt-3 ltr:ml-6 rtl:mr-6 flex-col ltr:border-l rtl:border-r group-hover:flex border-primary-300">
                          {item.submenus?.map(({ id, link, title }) => (
                            <li key={id}>
                              <Link to={link} className={cn('py-2.5 px-3 hover:text-primary-300 duration-300 inline-flex', pathname == link && 'text-primary-300')}>
                                {title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </AnimateHeight>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </React.Fragment>
        ))}

        <div className="py-16 flex flex-col items-center text-center">
          <div className="w-max relative mb-4">
            <img src="/images/users/user-s-2.png" className="rounded-full" width="60" alt="" />
            <span className="s-text font-semibold inline-flex px-2 py-1 text-neutral-0 bg-primary-300 absolute rounded-lg rounded-bl-none -top-4 -right-8">Free</span>
          </div>
          <h5 className="mb-2">Marvin McKinney</h5>
          <p className="s-text mb-5 xxl:mb-8">exam@gmail.com</p>
          <button className="w-full btn-primary">Upgrade Pro</button>
        </div>
      </div>
    </aside>
  )
}

export default VerticalSidebar
