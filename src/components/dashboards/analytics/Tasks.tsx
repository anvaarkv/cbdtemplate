import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'

interface Task {
  id: string
  label: string
  checked: boolean
}

const initialTasks: Task[] = [
  { id: 'checkbox1', label: 'Implement Authentication System', checked: false },
  { id: 'checkbox2', label: 'Develop Backed API', checked: true },
  { id: 'checkbox3', label: 'Design User Interface Mockups', checked: false },
  { id: 'checkbox4', label: 'Conduct Market Research', checked: true },
  { id: 'checkbox5', label: 'Complete Project Proposal', checked: false }
]

const Tasks: React.FC = () => {
  const [open, setOpen] = useState<string | null>(null)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const handleCheckboxChange = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, checked: !task.checked } : task)))
  }

  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <h4 className="bb-dashed-n30">Tasks</h4>
      <div className="flex flex-col">
        {tasks.map((task, index) => (
          <div key={task.id} className={`flex justify-between items-center ${index !== 0 ? 'py-5' : 'pb-5'} border-b border-neutral-30 dark:border-neutral-500`}>
            <label htmlFor={task.id} className={`option ${task.checked ? 'line-through text-neutral-100' : ''}`}>
              <input type="checkbox" id={task.id} checked={task.checked} onChange={() => handleCheckboxChange(task.id)} />
              <span className="checkbox primary"></span>
              {task.label}
            </label>
            <OutsideClickHandler onOutsideClick={() => setOpen(null)}>
              <div className="relative flex justify-center">
                <i className="las la-ellipsis-v cursor-pointer text-2xl" onClick={() => setOpen(open === task.id ? null : task.id)}></i>
                <ul className={`horiz-option ${open === task.id ? 'show' : 'hide'}`}>
                  <li>
                    <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                      <i className="las la-check-square text-xl"></i> Mark
                    </span>
                  </li>
                  <li>
                    <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                      <i className="las la-share-alt-square text-xl"></i> Share
                    </span>
                  </li>
                  <li>
                    <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                      <i className="las la-trash text-xl"></i> Delete
                    </span>
                  </li>
                </ul>
              </div>
            </OutsideClickHandler>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tasks
