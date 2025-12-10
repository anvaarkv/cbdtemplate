import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import { Dispatch, SetStateAction } from 'react'
type Props = {
  isCustomizerOpen: boolean
  setShowCustomizer: Dispatch<SetStateAction<boolean>>
}
const Customizer = ({ isCustomizerOpen, setShowCustomizer }: Props) => {
  const { changeDir, changeLayout, dir, layout, changeContrast, changePreset, changeTheme, contrast, preset, stretch, theme, toggleStretch, resetTheme } = useLayout()

  return (
    <div className="text-neutral-700 dark:text-neutral-10">
      <div className={cn('fixed top-0 duration-300 ltr:right-0 ltr:left-auto rtl:left-0 rtl:right-auto bottom-0 w-[312px] overflow-y-auto custom-scrollbar h-screen p-6 xl:p-8 bg-neutral-0 dark:bg-neutral-904 z-[25] shadow-xl', isCustomizerOpen ? 'translate-x-0 opacity-100 visible' : 'ltr:translate-x-full rtl:-translate-x-full opacity-0 invisible')}>
        <div className="flex justify-between items-center pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-dashed border-neutral-40 dark:border-neutral-500">
          <h4 className="text-xl font-semibold">Settings</h4>
          <div className="flex gap-4 items-center shrink-0 text-xl">
            <button onClick={resetTheme}>
              <i className="las la-redo-alt"></i>
            </button>
            <button onClick={() => setShowCustomizer(false)}>
              <i className="las la-times"></i>
            </button>
          </div>
        </div>

        <p className="md:text-lg font-medium mb-6">Mode</p>
        <div className="flex justify-between items-center gap-4 bb-dashed-n30">
          <button className="border grow p-6 rounded-lg border-primary-300 dark:border-neutral-500 bg-primary-50 text-primary-300 dark:text-neutral-10 dark:bg-neutral-903" onClick={() => changeTheme('light')}>
            <i className="las la-sun text-3xl"></i>
          </button>
          <button className="border grow p-6 rounded-lg dark:border-primary-300 bg-neutral-0 dark:text-primary-300 dark:bg-neutral-903" onClick={() => changeTheme('dark')}>
            <i className="las la-moon text-3xl"></i>
          </button>
        </div>

        <p className="md:text-lg font-medium mb-6">Direction</p>
        <div className="flex justify-between items-center gap-4 bb-dashed-n30">
          <button className="border dark:rtl:border-neutral-500 grow p-6 rounded-lg ltr:border-primary-300 ltr:bg-primary-50 ltr:text-primary-300 ltr:dark:text-primary-300 dark:text-neutral-10 dark:bg-neutral-903" onClick={() => changeDir('ltr')}>
            <i className="las la-align-left text-3xl"></i>
          </button>
          <button className="border dark:ltr:border-neutral-500 grow p-6 rounded-lg rtl:border-primary-300 bg-neutral-0 rtl:bg-primary-50 rtl:text-primary-300 dark:bg-neutral-903" onClick={() => changeDir('rtl')}>
            <i className="las la-align-right text-3xl"></i>
          </button>
        </div>

        <p className="md:text-lg font-medium mb-6">Contrast</p>
        <div className="flex justify-between items-center gap-4 bb-dashed-n30">
          <button className={cn('border grow p-6 rounded-lg', contrast == 'low' ? 'border-primary-300 bg-primary-50 text-primary-300' : 'border-neutral-30 dark:border-neutral-500')} onClick={() => changeContrast('low')}>
            <i className="las la-adjust text-3xl"></i>
          </button>
          <button className={cn('border flex items-center h-[86px] justify-center grow p-6 rounded-lg', contrast == 'high' ? 'border-primary-300 bg-primary-50 text-primary-300' : 'border-neutral-30 dark:border-neutral-500')} onClick={() => changeContrast('high')}>
            <img src="/images/contrast.png" width="24" className="dark:brightness-0 dark:invert" alt="" />
          </button>
        </div>

        <p className="md:text-lg font-medium mb-6">Layout</p>
        <div className="grid grid-cols-2 items-center gap-4 bb-dashed-n30">
          <div className={cn('col-span-1 border rounded-lg p-6 cursor-pointer', layout == 'vertical' ? 'border-primary-300' : 'border-neutral-30 dark:border-neutral-500')} onClick={() => changeLayout('vertical')}>
            <div className="p-1 rounded-md border border-neutral-30 dark:border-neutral-500 flex divide-x divide-neutral-30 dark:divide-neutral-500 gap-1">
              <div className="flex flex-col gap-1">
                <div className={cn('w-2 h-2 rounded-full', layout == 'vertical' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
                <div className={cn('h-[3px] w-[22px] rounded', layout == 'vertical' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
                <div className={cn('h-[3px] w-[12px] rounded', layout == 'vertical' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
              </div>
              <div className={cn('rounded h-[47px] w-[26px]', layout == 'vertical' ? 'bg-primary-300/30' : 'bg-neutral-40')}></div>
            </div>
          </div>

          <div className={cn('col-span-1 border rounded-lg p-6 cursor-pointer', layout == 'horizontal' ? 'border-primary-300' : 'border-neutral-30 dark:border-neutral-500')} onClick={() => changeLayout('horizontal')}>
            <div className="p-1 rounded-md border border-neutral-30 dark:border-neutral-500 flex flex-col divide-x divide-neutral-30 dark:divide-neutral-500 gap-1">
              <div className="flex items-center gap-1">
                <div className={cn('w-2 h-2 rounded-full', layout == 'horizontal' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
                <div className={cn('h-[4px] w-[14px] rounded', layout == 'horizontal' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
                <div className={cn('h-[4px] w-[8px] rounded', layout == 'horizontal' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
              </div>
              <div className={cn('rounded h-[34px] w-[46px]', layout == 'horizontal' ? 'bg-primary-100' : 'bg-neutral-40')}></div>
            </div>
          </div>
          <div className={cn('col-span-1 border rounded-lg p-6 cursor-pointer', layout == 'hovered' ? 'border-primary-300' : 'border-neutral-30 dark:border-neutral-500')} onClick={() => changeLayout('hovered')}>
            <div className="p-1 rounded-md border border-neutral-30 dark:border-neutral-500 flex divide-x divide-neutral-30 dark:divide-neutral-500 gap-1">
              <div className="flex flex-col gap-1">
                <div className={cn('w-2 h-2 rounded-full', layout == 'hovered' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
                <div className={cn('h-[2px] w-[8px] rounded', layout == 'hovered' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
                <div className={cn('h-[2px] w-[4px] rounded', layout == 'hovered' ? 'bg-primary-300' : 'bg-neutral-40')}></div>
              </div>
              <div className={cn('rounded h-[47px] w-[40px]', layout == 'hovered' ? 'bg-primary-100' : 'bg-neutral-40')}></div>
            </div>
          </div>
        </div>

        <p className="md:text-lg font-medium mb-6">Stretch</p>
        <div className="bb-dashed-n30">
          <button className="border grow p-6 flex justify-center items-center rounded-lg border-neutral-30 dark:border-neutral-500 w-full" onClick={toggleStretch}>
            {stretch ? (
              <span className="flex items-center gap-1 text-lg">
                <i className="las la-angle-right"></i>
                <span className="w-8 bb-dashed-n30"></span>
                <i className="las la-angle-left"></i>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-lg text-primary-300">
                <i className="las la-angle-left"></i>
                <span className="w-28 bb-dashed-n30 !border-primary-300"></span>
                <i className="las la-angle-right"></i>
              </span>
            )}
          </button>
        </div>

        <p className="md:text-lg font-medium mb-6">Presets</p>
        <div className="grid grid-cols-3 gap-4 bb-dashed-n30">
          <div onClick={() => changePreset('44 123 229')} className={cn('col-span-1 cursor-pointer size-[72px] rounded-md border border-neutral-20 dark:border-neutral-500 flex items-center justify-center', preset == '44 123 229' ? 'border-primary-200' : '')}>
            <div className={cn('duration-300 rounded-full bg-[#2C7BE5]', preset == '44 123 229' ? 'size-8' : 'size-5')}></div>
          </div>
          <div onClick={() => changePreset('142 51 255')} className={cn('col-span-1 cursor-pointer size-[72px] rounded-md border border-neutral-20 dark:border-neutral-500 flex items-center justify-center', preset == '142 51 255' ? 'border-primary-200' : '')}>
            <div className={cn('duration-300 rounded-full bg-secondary-300', preset == '142 51 255' ? 'size-8' : 'size-5')}></div>
          </div>
          <div onClick={() => changePreset('0 184 217')} className={cn('col-span-1 cursor-pointer size-[72px] rounded-md border border-neutral-20 dark:border-neutral-500 flex items-center justify-center', preset == '0 184 217' ? 'border-primary-200' : '')}>
            <div className={cn('duration-300 rounded-full bg-info-300', preset == '0 184 217' ? 'size-8' : 'size-5')}></div>
          </div>
          <div onClick={() => changePreset('34 197 94')} className={cn('col-span-1 cursor-pointer size-[72px] rounded-md border border-neutral-20 dark:border-neutral-500 flex items-center justify-center', preset == '34 197 94' ? 'border-primary-200' : '')}>
            <div className={cn('duration-300 rounded-full bg-success-300', preset == '34 197 94' ? 'size-8' : 'size-5')}></div>
          </div>
          <div onClick={() => changePreset('189 123 0')} className={cn('col-span-1 cursor-pointer size-[72px] rounded-md border border-neutral-20 dark:border-neutral-500 flex items-center justify-center', preset == '189 123 0' ? 'border-primary-200' : '')}>
            <div className={cn('duration-300 rounded-full bg-[#BD7B00]', preset == '189 123 0' ? 'size-8' : 'size-5')}></div>
          </div>
          <div onClick={() => changePreset('255 86 48')} className={cn('col-span-1 cursor-pointer size-[72px] rounded-md border border-neutral-20 dark:border-neutral-500 flex items-center justify-center', preset == '255 86 48' ? 'border-primary-200' : '')}>
            <div className={cn('duration-300 rounded-full bg-error-300', preset == '255 86 48' ? 'size-8' : 'size-5')}></div>
          </div>
        </div>
      </div>

      <button onClick={() => setShowCustomizer(true)} className="fixed bottom-5 ltr:right-5 rtl:left-5 z-[24] bg-primary-300 rounded-xl flex px-4 py-2 items-center gap-2 justify-center text-neutral-0 shadow-xl">
        <i className="las la-cog animate-spin-slow"></i>
        <span className="text-sm"> Customize </span>
      </button>

      {isCustomizerOpen && <div onClick={() => setShowCustomizer(false)} className="fixed z-[21] bg-neutral-900 bg-opacity-10 inset-0 duration-300"></div>}
    </div>
  )
}

export default Customizer
