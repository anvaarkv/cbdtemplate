import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import { Dispatch, SetStateAction, useState } from 'react'
import Customizer from '../Customizer'
import Logo from '../shared/Logo'
import LangSwitcher from './LangSwitcher'
import NotificationDropdown from './NotificationDropdown'
import ProfileDropdown from './ProfileDropdown'
type Props = {
  sidebarIsOpen: boolean
  setSidebarIsOpen: Dispatch<SetStateAction<boolean>>
}
const Topbar = ({ setSidebarIsOpen, sidebarIsOpen }: Props) => {
  const [showCustomizer, setShowCustomizer] = useState(false)
  const { isDark, layout, changeTheme } = useLayout()
  const [isFullscreen, setIsFullscreen] = useState(false)
  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      document.documentElement.requestFullscreen()
    }
    setIsFullscreen(!isFullscreen)
  }
  return (
    <>
      <nav
        className={cn(
          'w-full fixed top-0 p-3 shadow-custom-4 duration-300 z-10',
          sidebarIsOpen && layout == 'vertical' ? 'w-full xl:ltr:ml-[280px] xl:w-[calc(100%-280px)] xl:rtl:mr-[280px]' : 'w-full',
          sidebarIsOpen && layout == 'hovered' ? 'w-full xl:ltr:ml-[80px] xl:w-[calc(100%-80px)] xl:rtl:mr-[80px]' : 'w-full',
          layout == 'horizontal' ? 'bg-neutral-20 dark:bg-neutral-903' : 'bg-neutral-0 dark:bg-neutral-904'
        )}
      >
        <div className={cn('flex justify-between items-center', layout == 'horizontal' ? 'max-w-[1704px] w-full right-0 left-0 mx-auto' : '')}>
          <div className="flex gap-4 xxl:gap-6 items-center">
            {layout == 'horizontal' && (
              <div className="max-xl:hidden">
                <Logo />
              </div>
            )}

            <button onClick={() => setSidebarIsOpen(!sidebarIsOpen)} className={cn(layout == 'horizontal' && 'xl:hidden')}>
              <i className="las la-bars text-2xl"></i>
            </button>

            <form className={cn('max-w-[357px] max-md:hidden rounded-lg border focus-within:border-primary-300 border-neutral-30 dark:border-neutral-500 p-1 flex items-center', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-0 dark:bg-neutral-904')}>
              <input type="text" className="px-4 w-full bg-transparent text-sm" placeholder="Search..." />
              <span className="size-8 shrink-0 rounded-full flex items-center justify-center">
                <i className="las la-search text-xl"></i>
              </span>
            </form>
          </div>
          <div className="flex gap-3 xxl:gap-4 items-center">
            <button onClick={toggleFullscreen} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 text-xl dark:border-neutral-500', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
              {isFullscreen ? <i className="las la-compress"></i> : <i className="las la-expand"></i>}
            </button>

            {/* <!-- Dark ligth switch --> */}
            {isDark ? (
              <button onClick={() => changeTheme('light')} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-xl dark:border-neutral-500 dark:bg-neutral-700', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
                <i className="las la-sun"></i>
              </button>
            ) : (
              <button onClick={() => changeTheme('dark')} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-xl dark:border-neutral-500 dark:bg-neutral-700', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
                <i className="las la-moon"></i>
              </button>
            )}
            {/* <!-- Language switch --> */}
            <LangSwitcher />

            {/* <!-- Notification switch --> */}
            <NotificationDropdown />

            {/* <!-- user profile --> */}
            <ProfileDropdown />
          </div>
        </div>
      </nav>

      <Customizer isCustomizerOpen={showCustomizer} setShowCustomizer={setShowCustomizer} />
    </>
  )
}

export default Topbar
