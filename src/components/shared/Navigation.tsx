import { cn } from '@/utils/cn'
import { Dispatch, SetStateAction } from 'react'

import HorizontalSidebar from '../navigation/HorizontalSidebar'
import HoveredSidebar from '../navigation/HoveredSidebar'
import Topbar from '../navigation/Topbar'
import VerticalSidebar from '../navigation/VerticalSidebar'

type Props = {
  sidebarIsOpen: boolean
  setSidebarIsOpen: Dispatch<SetStateAction<boolean>>
}
const Navigation = ({ setSidebarIsOpen, sidebarIsOpen }: Props) => {
  return (
    <>
      {/* <!-- Topbar --> */}
      <Topbar sidebarIsOpen={sidebarIsOpen} setSidebarIsOpen={setSidebarIsOpen} />

      {/* <!-- Vertical Sidebar --> */}
      <VerticalSidebar sidebarIsOpen={sidebarIsOpen} />

      {/* <!-- Hovered --> */}
      <HoveredSidebar sidebarIsOpen={sidebarIsOpen} />

      {/* <!-- Horizontal topbar --> */}
      <HorizontalSidebar />

      {/* <!-- Sidebar Overlay --> */}
      <div className={cn('fixed inset-0 z-[11] bg-neutral-900/80 xl:hidden', sidebarIsOpen ? 'block' : 'hidden')}></div>
    </>
  )
}

export default Navigation
