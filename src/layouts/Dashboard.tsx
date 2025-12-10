import Footer from '@/components/shared/Footer'
import Navigation from '@/components/shared/Navigation'
import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import ScrollToTop from '@/utils/scrollToTop'
import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  const [sidebarIsOpen, setSidebarIsOpen] = useState(true)

  const { layout, contrast, stretch } = useLayout()
  const handleSidebar = () => {
    if (window.innerWidth > 1200) {
      setSidebarIsOpen(true)
    } else {
      setSidebarIsOpen(false)
    }
  }

  useEffect(() => {
    handleSidebar() // Call once on initial render

    const resizeListener = () => handleSidebar()
    window.addEventListener('resize', resizeListener)

    // Cleanup function
    return () => {
      window.removeEventListener('resize', resizeListener)
    }
  }, [])

  useEffect(() => {
    document.addEventListener('resize', () => {
      handleSidebar()
    })
  }, [])
  return (
    <div className="text-neutral-700 dark:text-neutral-20">
      <ScrollToTop />
      <Navigation sidebarIsOpen={sidebarIsOpen} setSidebarIsOpen={setSidebarIsOpen} />

      <main
        className={cn(
          'w-full text-neutral-700 min-h-screen dark:text-neutral-20 pt-[60px] md:pt-[66px] duration-300',
          sidebarIsOpen && layout == 'vertical' ? 'w-full xl:ltr:ml-[280px] xl:rtl:mr-[280px] xl:w-[calc(100%-280px)]' : 'w-full',
          sidebarIsOpen && layout == 'hovered' ? 'w-full xl:ltr:ml-[80px] xl:w-[calc(100%-80px)] xl:rtl:mr-[80px]' : 'w-full',
          layout == 'horizontal' && 'xl:!pt-[118px]',
          contrast == 'high' ? 'bg-neutral-0 dark:bg-neutral-904' : 'bg-neutral-20 dark:bg-neutral-903'
        )}
      >
        <div className={cn('p-3 md:p-4 xxl:p-6', layout == 'horizontal' && 'max-w-[1704px] mx-auto xxl:px-0 xxl:pt-8', stretch && 'xxxl:max-w-[92%] mx-auto')}>
          <Outlet />
        </div>
      </main>

      <Footer sidebar={sidebarIsOpen} menu="vertical" />
    </div>
  )
}

export default Dashboard
