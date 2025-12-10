import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'

const Popover = () => {
  const [popover1, setPopover1] = useState(false)
  const [popover2, setPopover2] = useState(false)
  const [position, setPosition] = useState('bottom-left')
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Popover" items={['Components', 'Popover']} />
      <section className="white-box">
        <div className=" grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 lg:col-span-6">
            {/* <!-- Basic --> */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Click</h4>
              <div className="relative flex justify-center">
                <button onClick={() => setPopover1(!popover1)} className="btn-primary">
                  Open Popover
                </button>
                {popover1 && (
                  <div className="shadow-custom-1 absolute left-1/2 top-full z-10 w-full max-w-[314px] origin-top -translate-x-1/2 rounded-lg bg-neutral-0 p-4 duration-300 dark:bg-neutral-904 md:p-6">
                    <OutsideClickHandler onOutsideClick={() => setPopover1(false)}>
                      <p className="l-text mb-4">Etiam feugiat lorem non metus</p>
                      <p className="s-text">Fusce vulputate eleifend sapien. Curabitur at lacus ac velit ornare lobortis.</p>
                    </OutsideClickHandler>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            {/* <!-- Basic --> */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Hover</h4>
              <div className="group relative mx-auto flex max-w-max justify-center">
                <button className="btn-primary-text">Hover with a Poppover</button>
                <div className="shadow-custom-1 invisible absolute left-1/2 top-full z-10 w-[314px] origin-top -translate-x-1/2 scale-0 rounded-lg bg-neutral-0 p-4 opacity-0 duration-300 group-hover:visible group-hover:scale-100 group-hover:opacity-100 dark:bg-neutral-904 md:p-6">
                  <p className="l-text mb-4">Etiam feugiat lorem non metus</p>
                  <p className="s-text">Fusce vulputate eleifend sapien. Curabitur at lacus ac velit ornare lobortis.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12">
            {/* <!-- Basic --> */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Customized</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 flex items-center justify-center md:col-span-1">
                  <div className="relative flex justify-center">
                    <button className="btn-primary" onClick={() => setPopover2(!popover2)}>
                      Open Popover
                    </button>
                    {popover2 && (
                      <div
                        className={cn(
                          'shadow-custom-1 absolute z-10 w-[314px] rounded-lg bg-neutral-0 p-4 duration-300 dark:bg-neutral-904 md:p-6',
                          position == 'bottom-left' && 'top-full left-0',
                          position == 'bottom-center' && 'top-full left-1/2 -translate-x-1/2',
                          position == 'bottom-right' && 'top-full right-0',
                          position == 'top-left' && 'bottom-full left-0',
                          position == 'top-center' && 'bottom-full left-1/2 -translate-x-1/2',
                          position == 'top-right' && 'bottom-full right-0',
                          position == 'right-bottom' && 'top-0 left-full',
                          position == 'right-center' && 'top-1/2 -translate-y-1/2 left-full',
                          position == 'right-top' && 'bottom-0 left-full',
                          position == 'left-bottom' && 'top-0 right-full',
                          position == 'left-center' && 'top-1/2 -translate-y-1/2 right-full',
                          position == 'left-top' && 'bottom-0 right-full'
                        )}
                      >
                        <OutsideClickHandler onOutsideClick={() => setPopover2(false)}>
                          <p className="l-text mb-4">Etiam feugiat lorem non metus</p>
                          <p className="s-text">Fusce vulputate eleifend sapien. Curabitur at lacus ac velit ornare lobortis.</p>
                        </OutsideClickHandler>
                      </div>
                    )}
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="mb-3 font-medium">Position</p>
                  <div className="flex flex-col gap-3">
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="bottom-left" value="bottom-left" />
                      <label className="cursor-pointer select-none" htmlFor="bottom-left">
                        Bottom Left
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="bottom-center" value="bottom-center" />
                      <label className="cursor-pointer select-none" htmlFor="bottom-center">
                        Bottom Center
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="bottom-right" value="bottom-right" />
                      <label className="cursor-pointer select-none" htmlFor="bottom-right">
                        Bottom Right
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="top-left" value="top-left" />
                      <label className="cursor-pointer select-none" htmlFor="top-left">
                        Top Left
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="top-center" value="top-center" />
                      <label className="cursor-pointer select-none" htmlFor="top-center">
                        Top Center
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="top-right" value="top-right" />
                      <label className="cursor-pointer select-none" htmlFor="top-right">
                        Top Right
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="right-bottom" value="right-bottom" />
                      <label className="cursor-pointer select-none" htmlFor="right-bottom">
                        Right Bottom
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="right-center" value="right-center" />
                      <label className="cursor-pointer select-none" htmlFor="right-center">
                        Right Center
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="right-top" value="right-top" />
                      <label className="cursor-pointer select-none" htmlFor="right-top">
                        Right Top
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="left-bottom" value="left-bottom" />
                      <label className="cursor-pointer select-none" htmlFor="left-bottom">
                        Left Bottom
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="left-center" value="left-center" />
                      <label className="cursor-pointer select-none" htmlFor="left-center">
                        Left Center
                      </label>
                    </div>
                    <div className="custom-radio flex cursor-pointer items-center gap-3">
                      <input type="radio" onChange={(e) => setPosition(e.target.value)} name="popover" id="left-top" value="left-top" />
                      <label className="cursor-pointer select-none" htmlFor="left-top">
                        Left Top
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Popover
