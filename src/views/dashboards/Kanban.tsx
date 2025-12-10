import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Modal from '@/components/shared/Modal'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import OutsideClickHandler from 'react-outside-click-handler'
import { ReactSortable } from 'react-sortablejs'
import Swal from 'sweetalert2'

const KanbanBoard = () => {
  const [projectList, setProjectList] = useState<any>([
    {
      id: 1,
      title: 'In Progress',
      tasks: [
        {
          projectId: 1,
          id: 1,
          title: 'Creating a new Portfolio on Dribble',
          description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
          image: true,
          date: ' 08 Aug, 2020',
          tags: ['designing']
        },
        {
          projectId: 1,
          id: 2,
          title: 'Singapore Team Meet',
          description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
          date: ' 09 Aug, 2020',
          tags: ['meeting']
        }
      ]
    },
    {
      id: 2,
      title: 'Pending',
      tasks: [
        {
          projectId: 2,
          id: 3,
          title: 'Plan a trip to another country',
          description: '',
          date: ' 10 Sep, 2020'
        }
      ]
    },
    {
      id: 3,
      title: 'Complete',
      tasks: [
        {
          projectId: 3,
          id: 4,
          title: 'Dinner with Kelly Young',
          description: '',
          date: ' 08 Aug, 2020'
        },
        {
          projectId: 3,
          id: 5,
          title: 'Launch New SEO Wordpress Theme ',
          description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          date: ' 09 Aug, 2020'
        }
      ]
    },
    {
      id: 4,
      title: 'Working',
      tasks: []
    }
  ])

  const changeValue = (e: any) => {
    const { value, id } = e.target
    setParams({ ...params, [id]: value })
  }
  const [params, setParams] = useState<any>({
    id: null,
    title: ''
  })
  const [paramsTask, setParamsTask] = useState<any>({
    projectId: null,
    id: null,
    title: '',
    description: '',
    tags: '',
    date: ''
  })

  const [selectedTask, setSelectedTask] = useState<any>(null)
  const [isAddProjectModal, setIsAddProjectModal] = useState(false)
  const [isAddTaskModal, setIsAddTaskModal] = useState(false)
  const [isDeleteModal, setIsDeleteModal] = useState(false)
  const [details, setDetails] = useState(false)
  const [isAssigneeModal, setIsAssigneeModal] = useState(false)
  const [startDate, setStartDate] = useState(new Date())
  const [endDate, setEndDate] = useState(new Date())
  const [priority, setPriority] = useState('low')

  const addEditProject = (project: any = null) => {
    setTimeout(() => {
      setParams({
        id: null,
        title: ''
      })
      if (project) {
        let projectData = JSON.parse(JSON.stringify(project))
        setParams(projectData)
      }
      setIsAddProjectModal(true)
    })
  }

  const showMessage = (msg = '', type = 'success') => {
    const toast: any = Swal.mixin({
      toast: true,
      position: 'top',
      showConfirmButton: false,
      timer: 3000,
      customClass: { container: 'toast' }
    })
    toast.fire({
      icon: type,
      title: msg,
      padding: '10px 20px'
    })
  }

  const saveProject = (e: any) => {
    e.preventDefault()
    if (!params.title) {
      showMessage('Title is required.', 'error')
      return false
    }

    if (params.id) {
      //update project
      const project = projectList.find((d: any) => d.id === params.id)
      project.title = params.title
    } else {
      //add project
      const lastId = projectList.reduce((max: number, obj: any) => (obj.id > max ? obj.id : max), projectList[0].id) || 0

      const project = {
        id: lastId + 1,
        title: params.title,
        tasks: []
      }
      projectList.push(project)
    }

    showMessage('Project has been saved successfully.')
    setIsAddProjectModal(false)
  }

  const deleteProject = (project: any) => {
    setProjectList(projectList.filter((d: any) => d.id !== project.id))
    showMessage('Project has been deleted successfully.')
  }

  const clearProjects = (project: any) => {
    setParamsTask((project.tasks = []))
  }

  const addTaskData = (e: any) => {
    const { value, id } = e.target
    setParamsTask({ ...paramsTask, [id]: value })
  }

  const addEditTask = (projectId: any, task: any = null) => {
    setParamsTask({
      projectId: projectId,
      id: null,
      title: '',
      description: '',
      tags: '',
      date: ''
    })
    if (task) {
      let data = JSON.parse(JSON.stringify(task))
      data.projectId = projectId
      data.tags = data.tags ? data.tags.toString() : ''
      setParamsTask(data)
    }
    setIsAddTaskModal(true)
  }

  const saveTask = (e: any) => {
    e.preventDefault()
    if (!paramsTask.title) {
      showMessage('Title is required.', 'error')
      return false
    }
    const project: any = projectList.find((d: any) => d.id === paramsTask.projectId)
    if (paramsTask.id) {
      //update task
      const task = project.tasks.find((d: any) => d.id === paramsTask.id)
      task.title = paramsTask.title
      task.description = paramsTask.description
      task.tags = paramsTask.tags?.length > 0 ? paramsTask.tags.split(',') : []
    } else {
      //add task
      let maxId = 0
      maxId = project.tasks?.length ? project.tasks.reduce((max: number, obj: any) => (obj.id > max ? obj.id : max), project.tasks[0].id) : 0

      const today = new Date()
      const dd = String(today.getDate()).padStart(2, '0')
      const mm = String(today.getMonth()) //January is 0!
      const yyyy = today.getFullYear()
      const monthNames: any = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const task = {
        projectId: paramsTask.projectId,
        id: maxId + 1,
        title: paramsTask.title,
        description: paramsTask.description,
        date: dd + ' ' + monthNames[mm] + ', ' + yyyy,
        tags: paramsTask.tags?.length > 0 ? paramsTask.tags.split(',') : []
      }
      setParamsTask(project.tasks.push(task))
    }

    showMessage('Task has been saved successfully.')
    setIsAddTaskModal(false)
  }

  const deleteConfirmModal = (projectId: any, task: any = null) => {
    setSelectedTask(task)
    setTimeout(() => {
      setIsDeleteModal(true)
    }, 10)
  }
  const deleteTask = () => {
    let project = projectList.find((d: any) => d.id === selectedTask.projectId)
    project.tasks = project.tasks.filter((d: any) => d.id !== selectedTask.id)
    showMessage('Task has been deleted successfully.')
    setIsDeleteModal(false)
  }

  const [attachments, setAttachments] = useState([
    {
      id: 1,
      img: '/images/carousel/basic-1.png'
    },
    {
      id: 2,
      img: '/images/carousel/basic-2.png'
    },
    {
      id: 3,
      img: '/images/carousel/basic-3.png'
    }
  ])

  const deleteItem = (index: any) => {
    setAttachments(attachments.filter((item) => item.id != index))
  }
  return (
    <>
      <div className="space-y-4 xxl:space-y-6">
        <BreadCrumb title="Kanban" items={['Pages', 'Kanban']} />
        <div className="white-box">
          <div className="flex justify-end">
            <button
              type="button"
              className="btn btn-primary flex"
              onClick={() => {
                addEditProject()
              }}
            >
              <i className="las la-plus"></i>
              New Project
            </button>
          </div>
          {/* project list  */}
          <div className="relative pt-5">
            <div className="perfect-scrollbar h-full -mx-2">
              <div className="overflow-x-auto flex items-start flex-nowrap gap-5 pb-2 px-2">
                {projectList.map((project: any) => {
                  return (
                    <div key={project.id} className="n20-box xl:p-5 w-80 xxl:w-[340px] flex-none" data-group={project.id}>
                      <div className="flex justify-between mb-5">
                        <h4 className="text-base font-semibold">{project.title}</h4>

                        <div className="flex items-center">
                          <TaskDropdown>
                            <li>
                              <button className="px-3 py-1.5 hover:bg-primary-50 w-full text-start" type="button" onClick={() => addEditProject(project)}>
                                Edit
                              </button>
                            </li>
                            <li>
                              <button className="px-3 py-1.5 hover:bg-primary-50 w-full text-start" type="button" onClick={() => deleteProject(project)}>
                                Delete
                              </button>
                            </li>
                            <li>
                              <button className="px-3 py-1.5 hover:bg-primary-50 w-full text-start" type="button" onClick={() => clearProjects(project)}>
                                Clear All
                              </button>
                            </li>
                          </TaskDropdown>
                        </div>
                      </div>
                      <ReactSortable
                        list={project.tasks}
                        setList={(newState, sortable) => {
                          if (sortable) {
                            const groupId: any = sortable.el.closest('[data-group]')?.getAttribute('data-group') || 0
                            const newList = projectList.map((task: any) => {
                              if (parseInt(task.id) === parseInt(groupId)) {
                                task.tasks = newState
                              }

                              return task
                            })
                            setProjectList(newList)
                          }
                        }}
                        animation={200}
                        group={{ name: 'shared', pull: true, put: true }}
                        ghostClassName="sortable-ghost"
                        dragClassName="sortable-drag"
                        className="connect-sorting-content min-h-[150px] space-y-4"
                      >
                        {project.tasks.map((task: any) => {
                          return (
                            <div onClick={() => setDetails(true)} className="sortable-list " key={project.id + '' + task.id}>
                              <div className="mb-5 last:mb-0 cursor-move flex flex-col gap-3 rounded-md bg-neutral-0 dark:bg-neutral-904 p-3 xxl:p-4 shadow">
                                {task.image ? <img src="/images/carousel/basic-5.png" alt="images" className="h-32 w-full object-cover rounded-md" /> : ''}
                                <div className="text-base font-medium">{task.title}</div>
                                <p className="break-all">{task.description}</p>
                                <div className="flex gap-2 items-center flex-wrap">
                                  {task.tags?.length ? (
                                    task.tags.map((tag: any, i: any) => {
                                      return (
                                        <div key={i} className="py-0.5 px-2 font-medium rounded-md duration-300 hover:bg-success-300 border border-success-200 bg-success-300/10 text-success-300 hover:text-neutral-0 flex items-center">
                                          <i className="las la-tag text-lg leading-normal"></i>
                                          <span className="ltr:ml-1 rtl:mr-1 text-sm">{tag}</span>
                                        </div>
                                      )
                                    })
                                  ) : (
                                    <div className="py-0.5 px-2 font-medium rounded-md duration-300 hover:bg-success-300 border border-success-200 bg-success-300/10 text-success-300 hover:text-neutral-0 flex items-center">
                                      <i className="las la-tag text-lg leading-normal"></i>
                                      <span className="ltr:ml-1 rtl:mr-1 text-sm">No Tags</span>
                                    </div>
                                  )}
                                </div>
                                <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-between">
                                  <div className="font-medium flex gap-2 items-center hover:text-primary">
                                    <i className="las la-calendar text-xl"></i>
                                    <span>{task.date}</span>
                                  </div>
                                  <div className="flex gap-1 items-center">
                                    <button onClick={() => addEditTask(project.id, task)} type="button" className="hover:text-info">
                                      <i className="las la-edit text-xl"></i>
                                    </button>
                                    <button onClick={() => deleteConfirmModal(project.id, task)} type="button" className="hover:text-danger">
                                      <i className="las la-trash text-xl"></i>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </ReactSortable>
                      <div className="pt-3">
                        <button type="button" className="btn btn-primary mx-auto" onClick={() => addEditTask(project.id)}>
                          <i className="las la-plus"></i>
                          New Task
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          {/* add project modal */}
          <Modal isOpen={isAddProjectModal} onClose={() => setIsAddProjectModal(false)} title={params.id ? 'Edit Project' : 'Add Project'}>
            <div>
              <form onSubmit={saveProject}>
                <div className="grid gap-5">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                    <label className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904" htmlFor="title">
                      Name
                    </label>
                    <input id="title" value={params.title} onChange={changeValue} type="text" className="mt-1 w-full bg-transparent py-2.5 xl:py-3.5" placeholder="Enter Name" />
                  </div>
                </div>

                <div className="flex justify-end items-center mt-8">
                  <button type="button" className="btn-error" onClick={() => setIsAddProjectModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary ltr:ml-4 rtl:mr-4">
                    {params.id ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          </Modal>
          {/* add task modal */}
          <Modal isOpen={isAddTaskModal} onClose={() => setIsAddTaskModal(false)} title={paramsTask.id ? 'Edit Task' : 'Add Task'}>
            <div>
              <form onSubmit={saveTask}>
                <div className="space-y-6">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                    <label className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904" htmlFor="taskTitle">
                      Name
                    </label>
                    <input id="title" value={paramsTask.title} onChange={addTaskData} type="text" className="w-full bg-transparent py-3 lg:py-4" placeholder="Enter Name" />
                  </div>
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                    <label className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904" htmlFor="taskTag">
                      Tag
                    </label>
                    <input id="tags" value={paramsTask.tags} onChange={addTaskData} type="text" className="w-full bg-transparent py-3 lg:py-4" placeholder="Enter Tag" />
                  </div>
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                    <label className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904" htmlFor="taskdesc">
                      Description
                    </label>
                    <textarea id="description" value={paramsTask.description} onChange={addTaskData} className="bg-transparent w-full min-h-[130px] mt-5" placeholder="Enter Description"></textarea>
                  </div>
                </div>
                <div className="flex justify-end gap-3 items-center mt-8">
                  <button onClick={() => setIsAddTaskModal(false)} type="button" className="btn-error-outlined">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {paramsTask.id ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          </Modal>
          {/* delete task modal */}

          <Modal isOpen={isDeleteModal} onClose={() => setIsDeleteModal(false)} title="Delete Task">
            <div className="p-5 text-center">
              <div className="mx-auto w-fit rounded-full bg-error-300/10 p-4 text-error-300 ring-2 ring-error-300/50">
                <i className="las la-trash text-5xl"></i>
              </div>
              <div className="mx-auto mt-5 text-base sm:w-3/4">Are you sure you want to delete Task?</div>

              <div className="mt-8 f-center">
                <button onClick={() => setIsDeleteModal(false)} type="button" className="btn-error-outlined xl:py-2 xl:px-5">
                  Cancel
                </button>
                <button onClick={deleteTask} type="button" className="btn-primary ltr:ml-4 rtl:mr-4 xl:py-2 xl:px-5">
                  Delete
                </button>
              </div>
            </div>
          </Modal>
        </div>
      </div>
      {details && <div onClick={() => setDetails(false)} className="inset-0 fixed bg-black m-0 bg-opacity-60 duration-300 z-[29]"></div>}
      <div className={`w-[312px] md:w-[470px] duration-300 fixed h-full top-0 right-0 z-30 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar ${details ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible'}`}>
        <div className="flex justify-between items-center bb-dashed-n30 !mb-0 px-3 sm:px-5 md:px-6 !py-5">
          <CustomSelect
            options={[
              { label: 'To Do', value: 'todo' },
              { label: 'In Progress', value: 'inprogress' },
              { label: 'Ready To Test', value: 'ready' },
              { label: 'Done', value: 'done' }
            ]}
            defaultValue={{ label: 'To Do', value: 'todo' }}
          />

          <div className="flex gap-4 items-center shrink-0 text-xl">
            <button>
              <i className="las la-thumbs-up"></i>
            </button>
            <button>
              <i className="las la-trash"></i>
            </button>
            <button onClick={() => setDetails(false)}>
              <i className="las la-times"></i>
            </button>
          </div>
        </div>
        <div className="flex justify-between items-center bb-dashed-n30 !mb-0 px-3 sm:px-5 md:px-6 !py-5">
          <h5>Creating a new Portfolio on Dribble</h5>
        </div>
        {/* <!-- reporter --> */}
        <Accordion title="Reporter">
          <img src="/images/avatar/avatar-big-1.png" className="size-10 lg:size-12 rounded-full" alt="" />
        </Accordion>
        {/* <!-- assignee --> */}
        <Accordion title="Assignee">
          <div className="flex gap-4">
            <img src="/images/avatar/avatar-big-1.png" className="size-10 lg:size-12 rounded-full" alt="" />
            <img src="/images/avatar/avatar-big-2.png" className="size-10 lg:size-12 rounded-full" alt="" />
            <img src="/images/avatar/avatar-big-3.png" className="size-10 lg:size-12 rounded-full" alt="" />
            <img src="/images/avatar/avatar-big-4.png" className="size-10 lg:size-12 rounded-full" alt="" />
            <button onClick={() => setIsAssigneeModal(true)} className="size-10 lg:size-12 rounded-full bg-neutral-20 f-center dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500">
              <i className="las la-plus text-lg"></i>
            </button>
            <Modal isOpen={isAssigneeModal} onClose={() => setIsAssigneeModal(false)} title="Assignee">
              <div>
                <form className="rounded-xl bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-2 flex mb-7 xxl:mb-10">
                  <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Email..." />
                  <button className="size-10 shrink-0 rounded-lg bg-primary-300 text-neutral-0 f-center">
                    <i className="las la-arrow-right text-2xl"></i>
                  </button>
                </form>
                <div className="flex flex-col gap-3 xxl:gap-5 mb-7 xxl:mb-10">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 md:gap-4">
                      <img src="/images/avatar/avatar-big-1.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                      <div>
                        <p className="mb-1 l-text font-medium">Arlene McCoy</p>
                        <p className="s-text">example@gmail.com</p>
                      </div>
                    </div>
                    <button className="text-primary-300 font-semibold flex items-center gap-2">
                      <i className="las la-check text-xl"></i> Assigned
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 md:gap-4">
                      <img src="/images/avatar/avatar-big-2.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                      <div>
                        <p className="mb-1 l-text font-medium">Robert Fox</p>
                        <p className="s-text">example@gmail.com</p>
                      </div>
                    </div>
                    <button className="text-primary-300 font-semibold flex items-center gap-2">
                      <i className="las la-check text-xl"></i> Assigned
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 md:gap-4">
                      <img src="/images/avatar/avatar-big-3.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                      <div>
                        <p className="mb-1 l-text font-medium">Kathryn Murphy</p>
                        <p className="s-text">example@gmail.com</p>
                      </div>
                    </div>
                    <button className="text-primary-300 font-semibold flex items-center gap-2">
                      <i className="las la-check text-xl"></i> Assigned
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 md:gap-4">
                      <img src="/images/avatar/avatar-big-4.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                      <div>
                        <p className="mb-1 l-text font-medium">Ronald Richards</p>
                        <p className="s-text">example@gmail.com</p>
                      </div>
                    </div>
                    <button className="font-semibold flex items-center gap-2">
                      <i className="las la-plus text-xl"></i> Assign
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 md:gap-4">
                      <img src="/images/avatar/avatar-big-5.png" className="w-8 lg:w-14 rounded-full" alt="avatar" />
                      <div>
                        <p className="mb-1 l-text font-medium">Kristin Watson</p>
                        <p className="s-text">example@gmail.com</p>
                      </div>
                    </div>
                    <button className="font-semibold flex items-center gap-2">
                      <i className="las la-plus text-xl"></i> Assign
                    </button>
                  </div>
                </div>
              </div>
              <button className="btn-primary-outlined">See All</button>
            </Modal>
          </div>
        </Accordion>

        {/* <!-- tags --> */}
        <Accordion title="Labels">
          <CustomSelect
            isMulti={true}
            options={[
              { label: 'Blue Bloods', value: 'Blue Bloods' },
              { label: 'Magnum P.I.', value: 'Magnum P.I.' },
              { label: 'An Innocent Man', value: 'An Innocent Man' },
              { label: 'In & Out', value: 'In & Out' },
              { label: 'Lassiter', value: 'Lassiter' },
              { label: 'Mr. Baseball', value: 'Mr. Baseball' },
              { label: 'Quigley Down Under', value: 'Quigley Down Under' },
              { label: 'Three Men and a Baby', value: 'Three Men and a Baby' }
            ]}
          />
        </Accordion>

        {/* <!-- due date --> */}
        <Accordion title="Due Date">
          <div className="flex gap-4 justify-between">
            <DatePicker selected={startDate} dateFormat="MMM dd, yyyy" className="border w-full border-neutral-40 dark:border-neutral-500 px-3 py-2 rounded-lg" onChange={(date) => setStartDate(date as Date)} />
            <DatePicker selected={endDate} dateFormat="MMM dd, yyyy" className="border w-full border-neutral-40 dark:border-neutral-500 px-3 py-2 rounded-lg" onChange={(date) => setEndDate(date as Date)} />
          </div>
        </Accordion>
        {/* <!-- priority --> */}
        <Accordion title="Priority">
          <div className="flex flex-wrap gap-3 mt-4">
            <button onClick={() => setPriority('low')} className={`flex text-sm items-center gap-2 px-4 py-1.5 rounded-full border ${priority === 'low' ? 'border-neutral-700 dark:border-neutral-0' : 'border-neutral-30 dark:border-neutral-500'}`}>
              <i className="las la-angle-double-down text-info-300"></i> Low
            </button>
            <button onClick={() => setPriority('medium')} className={`flex text-sm items-center gap-2 px-4 py-1.5 rounded-full border ${priority === 'medium' ? 'border-neutral-700 dark:border-neutral-0' : 'border-neutral-30 dark:border-neutral-500'}`}>
              <i className="las la-angle-double-right text-[#BD7B00]"></i> Medium
            </button>
            <button onClick={() => setPriority('high')} className={`flex text-sm items-center gap-2 px-4 py-1.5 rounded-full border ${priority === 'high' ? 'border-neutral-700 dark:border-neutral-0' : 'border-neutral-30 dark:border-neutral-500'}`}>
              <i className="las la-angle-double-up text-error-300"></i> High
            </button>
          </div>
        </Accordion>
        {/* <!-- description --> */}
        <Accordion title="Description">
          <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-3 py-2 dark:border-neutral-500">
            <label htmlFor="description" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
              Enter Description
            </label>
            <textarea
              rows={4}
              name="description"
              style={{ resize: 'none' }}
              className="w-full text-sm text-neutral-100 bg-transparent"
              id="description"
              defaultValue={'Create a responsive landing page for our new product launch. Include sections for product features, pricing, and customer testimonials. Ensure the design is mobile-friendly and aligns with our brand guidelines. Collaborate with the marketing team to integrate key messaging and call-to-action elements.'}
            ></textarea>
          </div>
        </Accordion>

        {/* <!-- attachment --> */}
        <Accordion title="Attachment">
          <div className="flex gap-3">
            {attachments.map((item) => (
              <div key={item.id} className="relative">
                <span onClick={() => deleteItem(item.id)} className="bg-error-50 cursor-pointer absolute top-1 right-1 rounded-full size-4 text-xs border border-error-300 text-error-300 f-center">
                  <i className="las la-times"></i>
                </span>
                <img src={item.img} className="size-16 lg:size-20 rounded-md" alt="" />
              </div>
            ))}
            <div className="size-16 lg:size-20 bg-neutral-20 dark:bg-neutral-903 rounded-md border border-neutral-40 dark:border-neutral-500 f-center">
              <input type="file" className="sr-only" name="file" id="file" />
              <label htmlFor="file">
                <i className="las la-cloud-upload-alt text-3xl"></i>
              </label>
            </div>
          </div>
        </Accordion>

        {/* <!-- messages --> */}
        <div className="bg-neutral-20 dark:bg-neutral-903 px-3 sm:px-5 md:px-6 !mb-0 !py-5">
          <div className="max-w-[328px] flex gap-3 items-start group">
            <div className="relative shrink-0">
              <img src="/images/avatar/avatar-big-4.png" width="32" height="32" className="rounded-full shrink-0" alt="" />
              <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-2 right-0"></span>
            </div>
            <div>
              <p className="text-xs text-neutral-100 mb-3">Eleanor, 9 hours ago</p>
              <div className="px-5 py-3 rounded-xl bg-neutral-0 dark:bg-neutral-904 mb-3">
                <p className="s-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 duration-300 group-hover:opacity-100">
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-smile text-xl"></i>
                </button>
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-trash text-xl"></i>
                </button>
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-share text-xl"></i>
                </button>
              </div>
            </div>
          </div>
          <div className="max-w-[328px] flex gap-3 items-start group">
            <div className="relative shrink-0">
              <img src="/images/avatar/avatar-big-4.png" width="32" height="32" className="rounded-full shrink-0" alt="" />
              <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-2 right-0"></span>
            </div>
            <div>
              <p className="text-xs text-neutral-100 mb-3">Eleanor, 4 hours ago</p>
              <img src="/images/carousel/basic-3.png" className="rounded-xl mb-3" alt="" />
              <div className="flex items-center gap-1 opacity-0 duration-300 group-hover:opacity-100">
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-smile text-xl"></i>
                </button>
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-trash text-xl"></i>
                </button>
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-share text-xl"></i>
                </button>
              </div>
            </div>
          </div>
          <div className="max-w-[328px] flex gap-3 items-start group">
            <div className="relative shrink-0">
              <img src="/images/avatar/avatar-big-4.png" width="32" height="32" className="rounded-full shrink-0" alt="" />
              <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-2 right-0"></span>
            </div>
            <div>
              <p className="text-xs text-neutral-100 mb-3">Eleanor, 9 hours ago</p>
              <div className="px-5 py-3 rounded-xl bg-neutral-0 dark:bg-neutral-904 mb-3">
                <p className="s-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 duration-300 group-hover:opacity-100">
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-smile text-xl"></i>
                </button>
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-trash text-xl"></i>
                </button>
                <button className="size-7 rounded-full f-center hover:bg-neutral-30 hover:dark:bg-neutral-500 duration-300">
                  <i className="las la-share text-xl"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- reset button --> */}
        <div className="px-3 sm:px-5 md:px-6 !mb-0 !py-5 flex gap-4 items-start">
          <img src="/images/avatar/avatar-1.png" width="40" className="rounded-l-full" alt="" />
          <div className="grow">
            <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-3 py-2 dark:border-neutral-500">
              <label htmlFor="msg" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                Message
              </label>
              <textarea placeholder="Enter Message" name="description" style={{ resize: 'none' }} className="w-full min-h-[80px] text-sm text-neutral-100 bg-transparent" id="msg"></textarea>
            </div>
            <div className="flex justify-between items-center gap-3 pt-4">
              <div className="flex gap-1.5 xxl:gap-3">
                <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-6 xxl:size-10 border border-neutral-40 dark:border-neutral-500 f-center">
                  <i className="las la-image text-lg"></i>
                </button>
                <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-6 xxl:size-10 border border-neutral-40 dark:border-neutral-500 f-center">
                  <i className="las la-cloud-upload-alt text-lg"></i>
                </button>
              </div>
              <button className="px-4 py-2 rounded-3xl bg-primary-300 text-neutral-0 flex items-center gap-2">
                Send <i className="las la-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default KanbanBoard

const TaskDropdown = ({ children }: { children: React.ReactNode }) => {
  const [taskDropdown, setTaskDropdown] = useState(false)
  return (
    <OutsideClickHandler onOutsideClick={() => setTaskDropdown(false)}>
      <div className="relative">
        <i className="las la-ellipsis-h text-2xl cursor-pointer" onClick={() => setTaskDropdown(!taskDropdown)}></i>
        <ul className={`horiz-option !px-0 !py-1.5 ${taskDropdown ? 'show' : 'hide'}`}>{children}</ul>
      </div>
    </OutsideClickHandler>
  )
}

const Accordion = ({ children, title }: { children: React.ReactNode; title: string }) => {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <div className="bb-dashed-n30 px-3 sm:px-5 md:px-6 !mb-0 !py-5">
      <div className="flex justify-between items-center">
        <p className="l-text font-medium">{title}</p>
        <button onClick={() => setIsOpen(!isOpen)} className="size-8 rounded-full hover:bg-neutral-20 dark:bg-neutral-500 duration-300 f-center">
          <i className={`las la-angle-down text-lg ${isOpen ? 'rotate-180' : ''}`}></i>
        </button>
      </div>
      <AnimateHeight duration={500} height={isOpen ? 'auto' : 0}>
        <div className="mt-4 lg:mt-6">{children}</div>
      </AnimateHeight>
    </div>
  )
}
