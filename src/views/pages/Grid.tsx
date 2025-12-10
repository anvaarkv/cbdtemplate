import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'

const Grid = () => {
  const [space, setSpace] = useState('gap-4')
  const [columns, setColumns] = useState('col-span-3')
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Grid" items={['Pages', 'Grid']} />
      <section className="white-box">
        <div className="flex flex-col gap-10 lg:gap-[60px]">
          <div className="bg-neutral-20 dark:bg-neutral-903 p-6 sm:p-8 lg:p-10 xl:p-[60px] rounded-xl">
            <h3 className="mb-6 lg:mb-8 pb-6 lg:pb-8 border-b border-neutral-40 dark:border-neutral-500 border-dashed">Spacing</h3>
            <h5 className="mb-6 text-center">
              Spacing: <span>{space}</span>
            </h5>
            <div className={cn('grid grid-cols-8', space)}>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
              <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl w-full h-24 col-span-1 shadow-10"></div>
            </div>
            <div className="flex flex-wrap justify-around gap-4 md:gap-6 mt-6">
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-0')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-0" checked={space == 'gap-0'} />
                <label className="primary" htmlFor="space-0">
                  0
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-2')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-1" checked={space == 'gap-2'} />
                <label className="primary" htmlFor="space-1">
                  1
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-4')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-2" checked={space == 'gap-4'} />
                <label className="primary" htmlFor="space-2">
                  2
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-6')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-3" checked={space == 'gap-6'} />
                <label className="primary" htmlFor="space-3">
                  3
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-8')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-4" checked={space == 'gap-8'} />
                <label className="primary" htmlFor="space-4">
                  4
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-10')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-5" checked={space == 'gap-10'} />
                <label className="primary" htmlFor="space-5">
                  5
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-12')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-6" checked={space == 'gap-12'} />
                <label className="primary" htmlFor="space-6">
                  6
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-14')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-7" checked={space == 'gap-14'} />
                <label className="primary" htmlFor="space-7">
                  7
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-16')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-8" checked={space == 'gap-16'} />
                <label className="primary" htmlFor="space-8">
                  8
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setSpace('gap-20')} type="radio" name="spacing" className="scale-125 accent-primary-300" id="space-9" checked={space == 'gap-20'} />
                <label className="primary" htmlFor="space-9">
                  9
                </label>
              </div>
            </div>
          </div>

          <div className="bg-neutral-20 dark:bg-neutral-903 p-6 sm:p-8 lg:p-10 xl:p-[60px] rounded-xl">
            <h3 className="mb-6 lg:mb-8 pb-6 lg:pb-8 border-b border-neutral-40 dark:border-neutral-500 border-dashed">Column</h3>
            <div className="grid grid-cols-12 gap-4 lg:gap-6 text-center">
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
              <div className={cn('bg-neutral-0 dark:bg-neutral-904 text-xs lg:text-sm rounded-xl w-full h-16 shadow-10 flex items-center justify-center', columns)}></div>
            </div>
            <div className="flex flex-wrap justify-around gap-4 md:gap-6 mt-6">
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setColumns('col-span-12')} type="radio" name="column" className="scale-125 accent-primary-300" id="col-1" checked={columns == 'col-span-12'} />
                <label className="primary" htmlFor="col-1">
                  1 Column
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setColumns('col-span-6')} type="radio" name="column" className="scale-125 accent-primary-300" id="col-2" checked={columns == 'col-span-6'} />
                <label className="primary" htmlFor="col-2">
                  2 Column
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setColumns('col-span-4')} type="radio" name="column" className="scale-125 accent-primary-300" id="col-3" checked={columns == 'col-span-4'} />
                <label className="primary" htmlFor="col-3">
                  3 Column
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setColumns('col-span-3')} type="radio" name="column" className="scale-125 accent-primary-300" id="col-4" checked={columns == 'col-span-3'} />
                <label className="primary" htmlFor="col-4">
                  4 Column
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setColumns('col-span-2')} type="radio" name="column" className="scale-125 accent-primary-300" id="col-6" checked={columns == 'col-span-2'} />
                <label className="primary" htmlFor="col-6">
                  6 Column
                </label>
              </div>
              <div className="flex gap-2 items-center custom-radio">
                <input onChange={() => setColumns('col-span-1')} type="radio" name="column" className="scale-125 accent-primary-300" id="col-12" checked={columns == 'col-span-1'} />
                <label className="primary" htmlFor="col-12">
                  12 Column
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Grid
