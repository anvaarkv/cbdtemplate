import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'

const items = [
  {
    title: 'Inbox',
    icon: 'las la-inbox'
  },
  {
    title: 'Drafts',
    icon: 'las la-envelope'
  },
  {
    title: 'Trash',
    icon: 'las la-trash'
  },
  {
    title: 'Spam',
    icon: 'las la-info-circle'
  }
]

const List = () => {
  const [selected, setSelected] = useState(items[0])
  const [opened, setOpened] = useState(false)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="List" items={['Components', 'List']} />
      <div className="white-box grid grid-cols-1 lg:grid-cols-2 gap-4 xxl:gap-6">
        {/* <!-- Simple --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Simple</h4>
          <ul className="flex flex-col rounded-xl border border-neutral-30 bg-neutral-0 py-1 dark:border-neutral-500 dark:bg-neutral-904">
            <li className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
              <i className="las la-inbox text-xl"></i>
              <span>Inbox</span>
            </li>
            <li className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
              <i className="las la-envelope text-xl"></i>
              <span>Drafts</span>
            </li>
            <li className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
              <i className="las la-trash text-xl"></i>
              <span>Trash</span>
            </li>
            <li className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
              <i className="las la-info-circle text-xl"></i>
              <span>Spam</span>
            </li>
          </ul>
        </div>
        {/* <!-- Selected --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Selected</h4>
          <ul className="flex flex-col rounded-xl border border-neutral-30 bg-neutral-0 py-1 dark:border-neutral-500 dark:bg-neutral-904">
            {items.map((item) => (
              <li onClick={() => setSelected(item)} key={item.title} className={cn('flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700', selected.title == item.title && 'bg-neutral-30 dark:bg-neutral-700')}>
                <i className={cn('text-xl', item.icon)}></i>
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* <!-- Selected --> */}
        {/* <!-- Simple --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Nested</h4>
          <div className="rounded-xl border border-neutral-30 bg-neutral-0 py-1 dark:border-neutral-500 dark:bg-neutral-904">
            <p className="px-4 pt-3">Nested list items</p>
            <div className="flex flex-col">
              <div className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <i className="las la-paper-plane text-xl"></i>
                <span>Sent Mail</span>
              </div>
              <div className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <i className="las la-envelope text-xl"></i>
                <span>Drafts</span>
              </div>
              <div onClick={() => setOpened(!opened)} className="flex cursor-pointer items-center justify-between gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <div className="flex items-center gap-2">
                  <i className="las la-inbox text-xl"></i>
                  <span>Inbox</span>
                </div>
                <i className={cn('las la-angle-down duration-300', opened && 'rotate-180')}></i>
              </div>
              <AnimateHeight height={opened ? 'auto' : 0}>
                <div className="flex cursor-pointer items-center gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                  <i className="lar la-star text-xl"></i>
                  <span>Starred</span>
                </div>
              </AnimateHeight>
            </div>
          </div>
        </div>
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Controlls</h4>
          <div className="rounded-xl border border-neutral-30 bg-neutral-0 py-1 dark:border-neutral-500 dark:bg-neutral-904">
            <div className="checkboxes-container flex flex-col">
              <div className="flex cursor-pointer items-center justify-between gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <div className="flex w-full justify-between gap-4 lg:gap-6">
                  <label htmlFor="checkbox22" className="option">
                    <input type="checkbox" id="checkbox22" aria-checked="true" />
                    <span className="checkbox default"></span>
                    Line Item 01
                  </label>
                  <i className="las la-comment-dots text-xl"></i>
                </div>
              </div>
              <div className="flex cursor-pointer items-center justify-between gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <div className="flex w-full justify-between gap-4 lg:gap-6">
                  <label htmlFor="checkbox23" className="option">
                    <input type="checkbox" id="checkbox23" aria-checked="true" defaultChecked />
                    <span className="checkbox default"></span>
                    Line Item 02
                  </label>
                  <i className="las la-comment-dots text-xl"></i>
                </div>
              </div>
              <div className="flex cursor-pointer items-center justify-between gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <div className="flex w-full justify-between gap-4 lg:gap-6">
                  <label htmlFor="checkbox24" className="option">
                    <input type="checkbox" id="checkbox24" aria-checked="true" />
                    <span className="checkbox default"></span>
                    Line Item 03
                  </label>
                  <i className="las la-comment-dots text-xl"></i>
                </div>
              </div>
              <div className="flex cursor-pointer items-center justify-between gap-2 px-5 py-3 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700">
                <div className="flex w-full justify-between gap-4 lg:gap-6">
                  <label htmlFor="checkbox25" className="option">
                    <input type="checkbox" id="checkbox25" aria-checked="true" />
                    <span className="checkbox default"></span>
                    Line Item 04
                  </label>
                  <i className="las la-comment-dots text-xl"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Simple --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Folder</h4>
          <ul className="flex flex-col rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 md:p-4 xl:p-6">
            <li className="flex cursor-pointer items-center gap-3 rounded-lg px-5 py-2 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700 md:gap-5">
              <button className="btn-primary-icon-soft">
                <i className="las la-image text-xl"></i>
              </button>
              <div className="flex flex-col">
                <p className="l-text mb-1">Photos</p>
                <span className="text-xs"> 01 June, 2024</span>
              </div>
            </li>
            <li className="flex cursor-pointer items-center gap-3 rounded-lg px-5 py-2 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700 md:gap-5">
              <button className="btn-primary-icon-soft">
                <i className="las la-briefcase text-xl"></i>
              </button>
              <div className="flex flex-col">
                <p className="l-text mb-1">Work</p>
                <span className="text-xs"> 01 June, 2024</span>
              </div>
            </li>
            <li className="flex cursor-pointer items-center gap-3 rounded-lg px-5 py-2 duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-700 md:gap-5">
              <button className="btn-primary-icon-soft">
                <i className="las la-umbrella text-xl"></i>
              </button>
              <div className="flex flex-col">
                <p className="l-text mb-1">Vacation</p>
                <span className="text-xs"> 01 June, 2024</span>
              </div>
            </li>
          </ul>
        </div>
        {/* <!-- Switch --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Switch</h4>
          <ul className="flex flex-col gap-4 rounded-xl border border-neutral-30 bg-neutral-0 py-4 dark:border-neutral-500 dark:bg-neutral-904 xl:py-6">
            <li className="flex items-center justify-between gap-2 px-5 duration-300">
              <div className="flex items-center gap-2">
                <i className="las la-wifi text-2xl"></i>
                <span>Wifi</span>
              </div>
              <label htmlFor="switch" className="switch">
                <input id="switch" type="checkbox" defaultChecked />
                <span className="inner"></span>
              </label>
            </li>
            <li className="flex items-center justify-between gap-2 px-5 duration-300">
              <div className="flex items-center gap-2">
                <i className="las la-bluetooth text-2xl"></i>
                <span>Bluetooth</span>
              </div>
              <label htmlFor="switch2" className="switch">
                <input id="switch2" type="checkbox" />
                <span className="inner"></span>
              </label>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default List
