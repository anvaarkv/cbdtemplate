import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'

const NotificationDropdown = () => {
  const [open, setOpen] = useState(false)
  const { layout } = useLayout()
  return (
    <OutsideClickHandler onOutsideClick={() => setOpen(false)}>
      <div className="relative">
        <span className="size-4 text-xs absolute -top-1 -right-1 flex justify-center items-center text-neutral-0 bg-primary-300 rounded-full"> 2 </span>
        <button onClick={() => setOpen(!open)} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 text-xl dark:border-neutral-500', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
          <i className="las la-bell"></i>
        </button>
        {open && (
          <div className="absolute top-full z-10 origin-[60%_0] rounded-md bg-neutral-0 shadow-[0px_6px_30px_0px_rgba(0,0,0,0.08)] duration-300 dark:bg-neutral-904 ltr:-right-[110px] sm:ltr:right-0 sm:ltr:origin-top-right rtl:-left-[120px] sm:rtl:left-0 sm:rtl:origin-top-left">
            <div className="flex items-center justify-between border-b p-3 dark:border-n500 lg:px-4">
              <h5 className="h5">Notifications</h5>
              <a href="#" className="text-xs text-primary-300 underline">
                View All
              </a>
            </div>
            <ul className="flex w-[300px] flex-col p-4">
              <div className="flex cursor-pointer gap-2 rounded-md p-2 duration-300 hover:bg-primary-300/10">
                <img src="/images/users/user-s-3.png" width="44" height="40" className="shrink-0 rounded-full" alt="img" />
                <div className="text-sm">
                  <div className="flex gap-1">
                    <span className="font-medium">Benjamin</span>
                    <span>Sent a message</span>
                  </div>
                  <span className="text-xs text-n100 dark:text-n50">1 hour ago</span>
                </div>
              </div>
              <div className="flex cursor-pointer gap-2 rounded-md p-2 duration-300 hover:bg-primary-300/10">
                <img src="/images/users/user-s-4.png" width="44" height="40" className="shrink-0 rounded-full" alt="img" />
                <div className="text-sm">
                  <div className="flex gap-1">
                    <span className="font-medium">Benjamin</span>
                    <span>Left a Comment</span>
                  </div>
                  <span className="text-xs text-n100 dark:text-n50">1 hour ago</span>
                </div>
              </div>
              <div className="flex cursor-pointer gap-2 rounded-md p-2 duration-300 hover:bg-primary-300/10">
                <img src="/images/users/user-s-2.png" width="44" height="40" className="shrink-0 rounded-full" alt="img" />
                <div className="text-sm">
                  <div className="flex gap-1">
                    <span className="font-medium">Benjamin</span>
                    <span>Sent a message</span>
                  </div>
                  <span className="text-xs text-n100 dark:text-n50">2 hour ago</span>
                </div>
              </div>
              <div className="flex cursor-pointer gap-2 rounded-md p-2 duration-300 hover:bg-primary-300/10">
                <img src="/images/users/user-s-1.png" width="44" height="40" className="shrink-0 rounded-full" alt="img" />
                <div className="text-sm">
                  <div className="flex gap-1">
                    <span className="font-medium">Samuel</span>
                    <span>Uploaded a file</span>
                  </div>
                  <span className="text-xs text-n100 dark:text-n50">Yesterday</span>
                </div>
              </div>
              <div className="flex cursor-pointer gap-2 rounded-md p-2 duration-300 hover:bg-primary-300/10">
                <img src="/images/users/user-s-2.png" width="44" height="40" className="shrink-0 rounded-full" alt="img" />
                <div className="text-sm">
                  <div className="flex gap-1">
                    <span className="font-medium">David</span>
                    <span>Left a Comment</span>
                  </div>
                  <span className="text-xs text-n100 dark:text-n50">Yesterday</span>
                </div>
              </div>
            </ul>
          </div>
        )}
      </div>
    </OutsideClickHandler>
  )
}

export default NotificationDropdown
