import BreadCrumb from '@/components/shared/BreadCrumb'
import { Slider } from '@mui/material'
import { useState } from 'react'

const SliderPage = () => {
  const [value, setValue] = useState<number>(50)
  const [rangeValue, setRangeValue] = useState<number[]>([20, 37])

  const handleChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number)
  }
  const handleRangeChange = (event: Event, newValue: number | number[]) => {
    setRangeValue(newValue as number[])
  }
  function valuetext(value: number) {
    return `${value}°C`
  }
  const marks = [
    {
      value: 0,
      label: '0°C'
    },
    {
      value: 20,
      label: '20°C'
    },
    {
      value: 37,
      label: '37°C'
    },
    {
      value: 100,
      label: '100°C'
    }
  ]
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Slider" items={['Pages', 'Slider']} />
      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6 relative z-[2]">
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Volume</h4>
              <div className="flex items-center gap-2">
                <i className="las la-volume-down text-2xl"></i>
                <div className="flex-1">
                  <Slider aria-label="Volume" value={value} onChange={handleChange} />
                </div>
                <i className="las la-volume-up text-2xl"></i>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Disabled</h4>
              <div className="w-full">
                <Slider disabled defaultValue={30} aria-label="Disabled slider" />
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Tempeature</h4>
              <Slider aria-label="Temperature" defaultValue={30} getAriaValueText={valuetext} valueLabelDisplay="auto" shiftStep={30} step={10} marks min={10} max={110} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Small Steps</h4>
              <Slider aria-label="Small steps" defaultValue={0.00000005} getAriaValueText={valuetext} step={0.00000001} marks min={-0.00000005} max={0.0000001} valueLabelDisplay="auto" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Sizes</h4>
              <div className="flex flex-col gap-5">
                <Slider size="small" defaultValue={70} aria-label="Small" valueLabelDisplay="auto" />
                <Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box !pb-14">
              <h4 className="bb-dashed-n40">Custom Marks</h4>
              <Slider aria-label="Custom marks" defaultValue={20} getAriaValueText={valuetext} step={10} valueLabelDisplay="auto" marks={marks} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box !pb-14">
              <h4 className="bb-dashed-n40">Restricted Values</h4>
              <Slider aria-label="Restricted values" defaultValue={20} getAriaValueText={valuetext} step={null} valueLabelDisplay="auto" marks={marks} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-4">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Range</h4>
              <Slider getAriaLabel={() => 'Temperature range'} value={rangeValue} onChange={handleRangeChange} valueLabelDisplay="auto" />
              <div className="mt-6 rounded-lg bg-neutral-0 p-3 dark:bg-neutral-904 md:px-5 md:py-4">
                <p className="m-text">
                  <span className="font-medium">Max: {rangeValue[0]}</span>
                </p>
                <p className="m-text">
                  <span className="font-medium">Min: {rangeValue[1]}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SliderPage
