import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'
const list = [
  { id: 1, title: 'Show all notification content' },
  { id: 2, title: 'Hide sensitive notification content' },
  { id: 3, title: 'Hide all notification content' }
]
const Menu = () => {
  const [menu1, setMenu1] = useState(false)
  const [menu2, setMenu2] = useState(false)
  const [menu3, setMenu3] = useState(false)
  const [selected, setSelected] = useState(list[0])
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Menu" items={['Components', 'Menu']} />
      <section className="white-box">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <div className="n20-box">
            {/* <!-- Simple --> */}
            <h4 className="bb-dashed-n40">Simple</h4>
            <div className="relative mx-auto max-w-max">
              <button onClick={() => setMenu1(!menu1)} className="btn-default-outlined rounded-lg">
                Open Menu
              </button>
              <OutsideClickHandler onOutsideClick={() => setMenu1(false)}>
                {menu1 && (
                  <ul className="absolute left-0 top-full z-10 mt-1 w-40 rounded-xl border border-neutral-30 bg-neutral-0 p-2 shadow-lg dark:border-neutral-500 dark:bg-neutral-904">
                    <li>
                      <button onClick={() => setMenu1(false)} className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                        Profile
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setMenu1(false)} className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                        My Account
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setMenu1(false)} className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </OutsideClickHandler>
            </div>
          </div>
          <div className="n20-box">
            {/* <!-- Simple --> */}
            <h4 className="bb-dashed-n40">Selected</h4>
            <div className="relative mx-auto w-full">
              <div onClick={() => setMenu2(!menu2)} className="flex cursor-pointer items-center justify-between rounded-xl border border-neutral-30 bg-neutral-0 px-4 lg:px-6 py-4 dark:border-neutral-600 dark:bg-neutral-904">
                <div>
                  <p className="text-base mb-1 font-medium">When device is locked</p>
                  <p className="text-xs">{selected.title}</p>
                </div>
                <span className="flex size-9 lg:size-11 items-center justify-center rounded-full border border-neutral-30 bg-neutral-20 duration-300 dark:border-neutral-500 dark:bg-neutral-903">
                  <i className="las la-angle-down text-lg"></i>
                </span>
              </div>
              <OutsideClickHandler onOutsideClick={() => setMenu2(false)}>
                {menu2 && (
                  <ul className="absolute left-0 top-full z-10 mt-1 w-full rounded-xl border border-neutral-30 bg-neutral-0 p-3 shadow-lg dark:border-neutral-500 dark:bg-neutral-904">
                    {list.map((item) => (
                      <li>
                        <button onClick={() => setSelected(item)} className={cn('block w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm', selected.title == item.title ? 'bg-primary-300/10 my-1 text-primary-300' : '')}>
                          {item.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </OutsideClickHandler>
            </div>
          </div>
          <div className="n20-box">
            {/* <!-- Simple --> */}
            <h4 className="bb-dashed-n40">Max Height</h4>
            <div className="relative mx-auto max-w-max">
              <button onClick={() => setMenu3(!menu3)} className="size-12 rounded-xl border border-neutral-30 bg-neutral-0 dark:border-neutral-600 dark:bg-neutral-904">
                <i className="las la-ellipsis-v text-2xl"></i>
              </button>
              <OutsideClickHandler onOutsideClick={() => setMenu3(false)}>
                {menu3 && (
                  <ul className="absolute left-0 top-full z-10 mt-1 max-h-40 w-40 overflow-y-auto rounded-xl border border-neutral-30 bg-neutral-0 p-2 shadow-lg dark:border-neutral-500 dark:bg-neutral-904">
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Profile</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">My Account</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Wishlist</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Settings</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Chat</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Bookmarks</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">History</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Favorites</button>
                    </li>
                    <li>
                      <button className="w-full rounded-lg px-3 py-2 text-start duration-300 hover:bg-primary-300/10 hover:text-primary-300 text-sm">Logout</button>
                    </li>
                  </ul>
                )}
              </OutsideClickHandler>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Menu
