import BreadCrumb from '@/components/shared/BreadCrumb'
import Modal from '@/components/shared/Modal'
import { cn } from '@/utils/cn'
import { DateCalendar, DateTimePicker, MobileDatePicker, MobileDateTimePicker, MobileTimePicker, StaticDatePicker, StaticTimePicker, TimePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import dayjs from 'dayjs'
import { useState } from 'react'
const items = ['Date', 'DateTime', 'Time', 'Range']
const Picker = () => {
  const [activeTab, setActiveTab] = useState(items[0])
  const [range1Start, setRange1Start] = useState(dayjs('2022-04-17'))
  const [range1End, setRange1End] = useState(dayjs('2022-04-17'))
  const [range2Start, setRange2Start] = useState(dayjs('2022-04-17'))
  const [range2End, setRange2End] = useState(dayjs('2022-04-17'))
  const [rangePicker1, setRangePicker1] = useState(false)
  const [rangePicker2, setRangePicker2] = useState(false)

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Picker" items={['Pages', 'Picker']} />
      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 flex max-w-max flex-wrap gap-4 rounded-2xl sm:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            {items.map((item) => (
              <button className={cn('rounded-full px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5', activeTab == item ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903')} key={item} onClick={() => setActiveTab(item)}>
                {item}
              </button>
            ))}
          </div>

          {/* Date picker */}
          {activeTab == 'Date' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Basic</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-6">
                      <DemoContainer components={['DatePicker']}>
                        <DatePicker className="w-full" label="For Desktop" />
                      </DemoContainer>
                      <DemoItem>
                        <MobileDatePicker label="For Mobile" defaultValue={dayjs('2024-04-17')} />
                      </DemoItem>
                    </div>
                  </LocalizationProvider>
                </div>
                {/* Views playground */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Views Playground</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-6">
                      <DemoContainer components={['DatePicker']}>
                        <DatePicker views={['year']} className="w-full grow" label="Year Only" />
                      </DemoContainer>
                      <DemoContainer components={['DatePicker']}>
                        <DatePicker views={['year', 'month', 'day']} openTo="year" className="w-full grow" label="Year, Month and Date" />
                      </DemoContainer>
                      <DemoContainer components={['DatePicker']}>
                        <DatePicker views={['day', 'month', 'year']} openTo="day" className="w-full grow" label="Invert the order of views" />
                      </DemoContainer>
                      <DemoContainer components={['DatePicker']}>
                        <DatePicker views={['day']} className="w-full grow" label="Just Date" />
                      </DemoContainer>
                    </div>
                  </LocalizationProvider>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Static Mode</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-6">
                      <StaticDatePicker defaultValue={dayjs('2024-04-17')} orientation="landscape" />
                    </div>
                  </LocalizationProvider>
                </div>
              </div>
            </div>
          )}
          {activeTab == 'DateTime' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Basic</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-6">
                      <DemoContainer components={['DatePicker']}>
                        <DateTimePicker label="DateTimePicker" className="w-full" />
                      </DemoContainer>
                    </div>
                  </LocalizationProvider>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Responsiveness</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-8">
                      <MobileDateTimePicker label="MobileDateTimePicker" defaultValue={dayjs('2022-04-17T15:30')} />
                      <DateTimePicker label="DateTimePicker" className="w-full" />
                      <DateTimePicker label="DateTimePicker" className="w-full" />
                    </div>
                  </LocalizationProvider>
                </div>
              </div>
            </div>
          )}
          {activeTab == 'Time' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Basic</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-6">
                      <TimePicker label="12 Hours" />
                      <TimePicker ampm={false} label="24 Hours" />
                    </div>
                  </LocalizationProvider>
                </div>
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Static Mode</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-6">
                      <StaticTimePicker defaultValue={dayjs('2022-04-17T15:30')} />
                      <StaticTimePicker orientation="landscape" defaultValue={dayjs('2022-04-17T15:30')} />
                    </div>
                  </LocalizationProvider>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Responsiveness</h4>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <div className="flex flex-col gap-8">
                      <MobileTimePicker label="MobileDateTimePicker" defaultValue={dayjs('2022-04-17T15:30')} />
                      <TimePicker label="For Desktop" className="w-full" />
                      <TimePicker className="w-full" />
                    </div>
                  </LocalizationProvider>
                </div>
              </div>
            </div>
          )}
          {activeTab == 'Range' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Input</h4>
                  <div className="flex justify-center items-center flex-col gap-4">
                    <button onClick={() => setRangePicker1(true)} className="btn-primary">
                      Click Me!
                    </button>
                    <span>Start : {range1Start.format('DD MMM YYYY')}</span>
                    <span>End : {range1End.format('DD MMM YYYY')}</span>
                  </div>
                  <Modal title="Select Date Range" isOpen={rangePicker1} onClose={() => setRangePicker1(false)}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <div className="flex flex-col gap-6 mb-6">
                        <DatePicker onChange={(date) => setRange1Start(dayjs(date))} value={range1Start} label="Start Date" />
                        <DatePicker onChange={(date) => setRange1End(dayjs(date))} value={range1End} label="End Date" />
                      </div>
                      <div className="flex gap-4">
                        <button onClick={() => setRangePicker1(false)} className="btn-primary">
                          Apply{' '}
                        </button>
                        <button onClick={() => setRangePicker1(false)} className="btn-primary-outlined">
                          Cancel
                        </button>
                      </div>
                    </LocalizationProvider>
                  </Modal>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Input</h4>
                  <div className="flex justify-center items-center flex-col gap-4">
                    <button onClick={() => setRangePicker2(true)} className="btn-primary">
                      Click Me!
                    </button>
                    <span>Start : {range2Start.format('DD MMM YYYY')}</span>
                    <span>End : {range2End.format('DD MMM YYYY')}</span>
                  </div>
                  <Modal title="Select Date Range" modalClass="max-w-max" isOpen={rangePicker2} onClose={() => setRangePicker2(false)}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <div className="flex max-sm:flex-col gap-6 mb-6">
                        <DateCalendar onChange={(date) => setRange2Start(dayjs(date))} value={range2Start} />
                        <DateCalendar onChange={(date) => setRange2End(dayjs(date))} value={range2End} />
                      </div>
                      <div className="flex gap-4">
                        <button onClick={() => setRangePicker2(false)} className="btn-primary">
                          Apply{' '}
                        </button>
                        <button onClick={() => setRangePicker2(false)} className="btn-primary-outlined">
                          Cancel
                        </button>
                      </div>
                    </LocalizationProvider>
                  </Modal>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Picker
