import BreadCrumb from '@/components/shared/BreadCrumb'
import { DateSelectArg, EventClickArg, EventInput } from '@fullcalendar/core'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import listPlugin from '@fullcalendar/list'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import React, { useRef, useState } from 'react'
import Swal from 'sweetalert2'

interface Event extends EventInput {
  id: string
  title: string
  start: string
  end: string
  className: string
  description: string
}
const now = new Date()
const getMonth = (dt: Date, add: number = 0): string => {
  let month = dt.getMonth() + 1 + add
  return month < 10 ? `0${month}` : `${month}`
}
const eventList = [
  {
    id: '1',
    title: 'All Day Event',
    start: `${now.getFullYear()}-${getMonth(now)}-01T14:30:00`,
    end: `${now.getFullYear()}-${getMonth(now)}-02T14:30:00`,
    className: 'danger',
    description: 'Aenean fermentum quam vel sapien rutrum cursus. Vestibulum imperdiet finibus odio, nec tincidunt felis facilisis eu.'
  },
  {
    id: '2',
    title: 'Site Visit',
    start: `${now.getFullYear()}-${getMonth(now)}-07T19:30:00`,
    end: `${now.getFullYear()}-${getMonth(now)}-08T14:30:00`,
    className: 'primary',
    description: 'Etiam a odio eget enim aliquet laoreet. Vivamus auctor nunc ultrices varius lobortis.'
  },
  {
    id: '3',
    title: 'Product Lunching Event',
    start: `${now.getFullYear()}-${getMonth(now)}-17T14:30:00`,
    end: `${now.getFullYear()}-${getMonth(now)}-18T14:30:00`,
    className: 'info',
    description: 'Proin et consectetur nibh. Mauris et mollis purus. Ut nec tincidunt lacus. Nam at rutrum justo, vitae egestas dolor.'
  },
  {
    id: '8',
    title: 'Dinner',
    start: `${now.getFullYear()}-${getMonth(now)}-12T20:00:00`,
    end: `${now.getFullYear()}-${getMonth(now)}-13T20:00:00`,
    className: 'danger',
    description: 'Sed purus urna, aliquam et pharetra ut, efficitur id mi. Pellentesque ut convallis velit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  },
  {
    id: '9',
    title: 'Birthday Party',
    start: `${now.getFullYear()}-${getMonth(now)}-27T20:00:00`,
    end: `${now.getFullYear()}-${getMonth(now)}-28T20:00:00`,
    className: 'success',
    description: 'Sed purus urna, aliquam et pharetra ut, efficitur id mi. Pellentesque ut convallis velit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  },
  {
    id: '10',
    title: 'New Talent Event',
    start: `${now.getFullYear()}-${getMonth(now, 1)}-24T08:12:14`,
    end: `${now.getFullYear()}-${getMonth(now, 1)}-27T22:20:20`,
    className: 'danger',
    description: 'Sed purus urna, aliquam et pharetra ut, efficitur id mi. Pellentesque ut convallis velit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  },
  {
    id: '11',
    title: 'Other new',
    start: `${now.getFullYear()}-${getMonth(now, -1)}-13T08:12:14`,
    end: `${now.getFullYear()}-${getMonth(now, -1)}-16T22:20:20`,
    className: 'primary',
    description: 'Pellentesque ut convallis velit. Sed purus urna, aliquam et pharetra ut, efficitur id mi. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  },
  {
    id: '13',
    title: 'Upcoming Event',
    start: `${now.getFullYear()}-${getMonth(now, 1)}-15T08:12:14`,
    end: `${now.getFullYear()}-${getMonth(now, 1)}-18T22:20:20`,
    className: 'primary',
    description: 'Pellentesque ut convallis velit. Sed purus urna, aliquam et pharetra ut, efficitur id mi. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  }
]
const Calendar: React.FC = () => {
  const [isAddEventModal, setIsAddEventModal] = useState(false)
  const [filter, setFilter] = useState(false)
  const [events, setEvents] = useState<Event[]>(eventList)
  const [params, setParams] = useState({
    id: null as string | null,
    title: '',
    start: '',
    end: '',
    description: '',
    type: 'primary'
  })
  const [minStartDate, setMinStartDate] = useState(new Date().toISOString().slice(0, 16))
  const [minEndDate, setMinEndDate] = useState(new Date().toISOString().slice(0, 16))
  const calendarRef = useRef<FullCalendar>(null)
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(eventList)

  const editEvent = (data?: EventClickArg) => {
    const defaultParams = {
      id: null,
      title: '',
      start: '',
      end: '',
      description: '',
      type: 'primary'
    }

    if (data) {
      const obj = data.event
      setParams({
        id: obj.id || null,
        title: obj.title || '',
        start: dateFormat(obj.start as Date),
        end: dateFormat(obj.end as Date),
        type: obj.classNames ? obj.classNames[0] : 'primary',
        description: obj.extendedProps ? obj.extendedProps.description : ''
      })
      setMinStartDate(new Date().toISOString().slice(0, 16))
      setMinEndDate(dateFormat(obj.start as Date))
    } else {
      setParams(defaultParams)
      setMinStartDate(new Date().toISOString().slice(0, 16))
      setMinEndDate(new Date().toISOString().slice(0, 16))
    }

    setIsAddEventModal(true)
  }

  const editDate = (data: DateSelectArg) => {
    editEvent({ event: { start: data.start, end: data.end } } as EventClickArg)
  }

  const dateFormat = (dt: Date): string => {
    return new Date(dt).toISOString().slice(0, 16)
  }

  const saveEvent = () => {
    if (!params.title || !params.start || !params.end) {
      return
    }

    if (params.id) {
      setEvents(events.map((event) => (event.id === params.id ? { ...event, ...params, className: params.type, id: params.id } : event)))
    } else {
      const maxEventId = Math.max(...events.map((e) => parseInt(e.id)), 0)
      const newEvent: Event = {
        ...params,
        id: (maxEventId + 1).toString(),
        className: params.type,
        title: params.title,
        start: params.start,
        end: params.end,
        description: params.description
      }
      setEvents([...events, newEvent])
    }

    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi()
      calendarApi.refetchEvents()
    }

    showMessage('Event has been saved successfully.')
    setIsAddEventModal(false)
  }

  const startDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const dateStr = event.target.value
    if (dateStr) {
      setMinEndDate(dateFormat(new Date(dateStr)))
      setParams({ ...params, end: '' })
    }
  }

  const showMessage = (msg: string, type: 'success' | 'error' = 'success') => {
    Swal.fire({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      icon: type,
      title: msg,
      padding: '10px 20px'
    })
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Calendar" items={['Pages', 'Calendar']} />
      <div className="white-box">
        <div>
          <div className="flex items-center justify-between bb-dashed-n30">
            <h4>Calendar</h4>
            <button type="button" className="btn-primary-outlined xl:py-2 xl:px-5" onClick={() => editEvent()}>
              <i className="las la-plus"></i>
              Create Event
            </button>
            {isAddEventModal && (
              <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60 dark:bg-neutral-40/80">
                <div className="flex min-h-screen items-center justify-center px-4" onClick={() => setIsAddEventModal(false)}>
                  <div onClick={(e) => e.stopPropagation()} className="white-box xl:p-5 my-8 w-[90%] max-w-lg overflow-hidden rounded-lg border-0 p-0 md:w-full">
                    <div className="flex justify-between items-center bb-dashed-n30">
                      <h5>{params.id ? 'Edit Event' : 'Add Event'}</h5>
                      <button type="button" onClick={() => setIsAddEventModal(false)}>
                        <i className="las la-times text-xl"></i>
                      </button>
                    </div>
                    <div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          saveEvent()
                        }}
                      >
                        <div className="mb-5 relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 xl:px-5">
                          <label htmlFor="title" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                            Event Title :
                          </label>
                          <input id="title" type="text" name="title" className="w-full bg-transparent py-3" placeholder="Enter Event Title" value={params.title} onChange={(e) => setParams({ ...params, title: e.target.value })} required />
                          <div className="mt-2 text-danger" id="titleErr"></div>
                        </div>
                        <div className="mb-5 relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 xl:px-5">
                          <label htmlFor="description" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                            Event Description :
                          </label>
                          <textarea id="description" name="description" className="form-textarea min-h-[130px] pt-4 w-full bg-transparent" placeholder="Enter Event Description" value={params.description} onChange={(e) => setParams({ ...params, description: e.target.value })}></textarea>
                        </div>
                        <div className="mb-5">
                          <label htmlFor="switch14" className="switch flex max-w-max">
                            <input id="switch14" type="checkbox" checked={params.type === 'allDay'} onChange={(e) => setParams({ ...params, type: e.target.checked ? 'allDay' : 'timed' })} />
                            <span className="inner primary"></span>
                            All Day
                          </label>
                        </div>
                        <div className="mb-5 relative flex items-center gap-4 rounded-xl border border-neutral-30 ltr:pl-4 rtl:pr-4 dark:border-neutral-500">
                          <label htmlFor="dateStart" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                            Start Date :
                          </label>
                          <input
                            id="dateStart"
                            type="datetime-local"
                            name="start"
                            className="py-3 w-full bg-transparent"
                            placeholder="Event Start Date"
                            value={params.start}
                            min={minStartDate}
                            onChange={(e) => {
                              startDateChange(e)
                              setParams({ ...params, start: e.target.value })
                            }}
                            required
                          />
                          <div className="mt-2 text-danger" id="startDateErr"></div>
                        </div>
                        <div className="mb-5 relative flex items-center gap-4 rounded-xl border border-neutral-30 ltr:pl-4 rtl:pr-4 dark:border-neutral-500">
                          <label htmlFor="dateEnd" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                            End Date :
                          </label>
                          <input id="dateEnd" type="datetime-local" name="end" className="py-3 w-full bg-transparent" placeholder="Event End Date" value={params.end} min={minEndDate} onChange={(e) => setParams({ ...params, end: e.target.value })} required />
                          <div className="mt-2 text-danger" id="endDateErr"></div>
                        </div>
                        <div className="mt-8 flex items-center justify-end">
                          <button type="button" className="btn-primary-outlined" onClick={() => setIsAddEventModal(false)}>
                            Cancel
                          </button>
                          <button type="submit" className="btn-primary ltr:ml-4 rtl:mr-4">
                            {params.id ? 'Update Event' : 'Create Event'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="overflow-x-auto">
            <div className="calendar-wrapper min-w-[500px]" id="calendar">
              <FullCalendar
                ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                  left: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek',
                  center: 'prev title next',
                  right: 'today filterButton'
                }}
                customButtons={{
                  filterButton: {
                    icon: 'chevrons-right',
                    click: () => setFilter(true)
                  }
                }}
                editable={false}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                weekends={true}
                events={events}
                eventClick={(info) => editEvent(info)}
                select={(info) => editDate(info)}
              />
            </div>
          </div>

          {/* Filter sidebar */}
          {filter && <div className="fixed inset-0 z-[29] bg-black bg-opacity-60" onClick={() => setFilter(false)}></div>}
          <div className={`w-[312px] duration-300 fixed h-full top-0 right-0 z-30 p-4 md:p-6 lg:p-8 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar ${filter ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible'}`}>
            <div className="flex justify-between items-center pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-dashed border-neutral-40 dark:border-neutral-500">
              <h4 className="text-2xl font-semibold">Filters</h4>
              <div className="flex gap-4 items-center shrink-0 text-xl">
                <button>
                  <i className="las la-redo-alt"></i>
                </button>
                <button onClick={() => setFilter(false)}>
                  <i className="las la-times"></i>
                </button>
              </div>
            </div>
            <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 items-center p-1 flex mb-6" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                className="px-4 py-2 w-full text-sm bg-transparent"
                placeholder="Search..."
                onChange={(e) => {
                  const searchTerm = e.target.value.toLowerCase()
                  const filteredEvents = events.filter((event) => event.title.toLowerCase().includes(searchTerm) || event.description.toLowerCase().includes(searchTerm))
                  setFilteredEvents(filteredEvents)
                }}
              />
              <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                <i className="las la-search text-xl"></i>
              </button>
            </form>

            <div className="bb-dashed-n30">
              <p className="l-text font-medium mb-6">Range</p>
              <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6 mb-6">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Start Date
                </label>
                <input type="date" className="w-full bg-transparent py-2.5" />
              </div>
              <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  End Date
                </label>
                <input type="date" className="w-full bg-transparent py-2.5" />
              </div>
            </div>

            <div className="mt-6 bb-dashed-n30">
              <p className="l-text font-medium mb-6">All Events</p>
              <div className="space-y-4">
                {filteredEvents.map((event) => (
                  <div key={event.id} className={`p-4 rounded-lg bg-${event.className}-100 dark:bg-${event.className}-900/20`}>
                    <h6 className="font-semibold mb-2">{event.title}</h6>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">{event.description.slice(0, 20)}...</p>
                    <div className="text-xs text-neutral-500 dark:text-neutral-500">
                      <p>Start: {new Date(event.start).toLocaleString()}</p>
                      <p>End: {new Date(event.end).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calendar
