import CustomSelect from '@/components/shared/CustomSelect'
import Dropdown from '@/components/shared/Dropdown'
import Modal from '@/components/shared/Modal'
import { useState } from 'react'

const permissionList = [
  { id: 0, checked: false, name: 'Management', assignedTo: ['Administrator'], createdAt: '14 Apr 2024, 8:43 PM' },
  { id: 1, checked: false, name: 'Manage Billing & Roles', assignedTo: ['Administrator'], createdAt: '14 Apr 2024, 8:44 PM' },
  { id: 2, checked: false, name: 'Add & Remove Users', assignedTo: ['Administrator', 'Manager'], createdAt: '14 Apr 2024, 8:45 PM' },
  { id: 3, checked: false, name: 'Project Planning', assignedTo: ['Administrator', 'User', 'Support'], createdAt: '14 Apr 2024, 8:46 PM' },
  { id: 4, checked: false, name: 'Manage Email Sequences', assignedTo: ['Administrator', 'User', 'Support'], createdAt: '14 Apr 2024, 8:47 PM' },
  { id: 5, checked: false, name: 'Client Communication', assignedTo: ['Administrator', 'Manager'], createdAt: '14 Apr 2024, 8:48 PM' },
  { id: 6, checked: false, name: 'Only View', assignedTo: ['Administrator', 'Restricted User'], createdAt: '14 Apr 2024, 8:49 PM' },
  { id: 7, checked: false, name: 'Financial Management', assignedTo: ['Administrator', 'Manager'], createdAt: '14 Apr 2024, 8:50 PM' },
  { id: 8, checked: false, name: 'Manage Others Tasks', assignedTo: ['Administrator'], createdAt: '14 Apr 2024, 8:51 PM' }
]
const Permissions = () => {
  const [addPermissionModal, setAddPermissionModal] = useState(false)
  const [permissions, setPermissions] = useState(permissionList)

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setPermissions(permissions.map((permission) => ({ ...permission, checked: checked })))
    } else {
      setPermissions(permissions.map((permission) => (permission.id.toString() === name ? { ...permission, checked: checked } : permission)))
    }
  }
  const isAllChecked = () => {
    return permissions.every((permission) => permission.checked)
  }
  return (
    <div className="white-box">
      <div className="flex flex-wrap gap-3 justify-between items-center bb-dashed-n30">
        <h4>Permissions List</h4>
        <div className="flex flex-wrap items-center gap-4">
          <form className="max-w-[425px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 px-3 items-center flex">
            <i className="las la-search text-xl"></i>
            <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
          </form>
          <button onClick={() => setAddPermissionModal(true)} className="btn-primary-outlined">
            <i className="las la-user-plus"></i> Add Permission
          </button>
          <Modal title="Add Permission" isOpen={addPermissionModal} modalClass="max-w-3xl" onClose={() => setAddPermissionModal(false)}>
            <div className="py-3 px-4 lg:px-6 lg:py-4 rounded-xl border border-warning-75 bg-warning-300/10 flex justify-between items-center mb-6">
              <div className="flex gap-4 items-start">
                <span className="size-8 rounded-md bg-warning-300 f-center text-neutral-900">
                  <i className="las la-info-circle text-xl"></i>
                </span>
                <div>
                  <p className="l-text font-medium mb-2">Warning</p>
                  <span className="s-text font-medium text-warning-500">Account is waiting for confirmation!</span>
                </div>
              </div>
            </div>
            <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6 mb-6">
              <label htmlFor="name" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                Name
              </label>
              <input type="text" placeholder="Management" id="name" className="w-full bg-transparent py-3 lg:py-4" />
            </div>
            <label htmlFor="checkbox22" className="option mb-6">
              <input type="checkbox" id="checkbox22" aria-checked="false" />
              <span className="checkbox default"></span>
              Set as core permission
            </label>
            <div className="flex gap-4 xxl:gap-6">
              <button className="btn-primary" onClick={() => setAddPermissionModal(false)}>
                Add
              </button>
              <button className="btn-primary-outlined" onClick={() => setAddPermissionModal(false)}>
                Cancel
              </button>
            </div>
          </Modal>
          <div className="flex items-center gap-3">
            <span>Sort By : </span>
            <CustomSelect
              options={[
                { label: 'All', value: 'all' },
                { label: 'New', value: 'new' },
                { label: 'Old', value: 'old' }
              ]}
              defaultValue={{ label: 'All', value: 'all' }}
            />
          </div>
        </div>
      </div>

      <div className="checkboxes-container overflow-x-auto">
        <table className="w-full whitespace-nowrap">
          <thead className="text-left">
            <tr className="bg-neutral-20 dark:bg-neutral-903">
              <th className="px-6 py-3 duration-300">
                <label htmlFor="checkbox2" className="option">
                  <input type="checkbox" name="select-all" id="checkbox2" checked={isAllChecked()} onChange={handleSelect} aria-checked="false" />
                  <span className="checkbox primary"></span>
                </label>
              </th>
              <th className="px-6 py-3 duration-300">Name</th>
              <th className="px-6 py-3 duration-300">Assigned To</th>
              <th className="px-6 py-3 duration-300">Create Date</th>
              <th className="px-6 py-3 text-center duration-300">Action</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {permissions.map(({ id, checked, name, assignedTo, createdAt }) => (
              <tr key={id} className="border-b border-neutral-30 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:hover:bg-neutral-903">
                <td className="px-6 py-4">
                  <label htmlFor={id.toString()} className="option">
                    <input type="checkbox" checked={checked} name={id.toString()} id={id.toString()} onChange={handleSelect} aria-checked={checked} />
                    <span className="checkbox primary"></span>
                  </label>
                </td>
                <td className="px-6 py-4">
                  <span className="m-text">{name}</span>
                </td>
                <td className="px-6 py-4 flex gap-3">
                  {assignedTo.map((user, index) => (
                    <span
                      key={index}
                      className={`py-2 px-5 rounded-3xl text-xs border ${user === 'Administrator' && 'bg-primary-300/10 border-primary-100 text-primary-300'} ${user === 'Manager' && 'bg-success-300/10 border-success-100 text-success-300'} ${user === 'User' && 'bg-warning-300/10 border-warning-100 text-warning-300'} ${user === 'Support' && 'bg-error-300/10 border-error-100 text-error-300'} ${user === 'Restricted User' && 'bg-neutral-300/10 border-neutral-50 text-neutral-100'}`}
                    >
                      <span className="mr-2">{user}</span>
                    </span>
                  ))}
                </td>
                <td className="px-6 py-4">
                  <span className="m-text">{createdAt}</span>
                </td>
                <td className="px-6 py-4">
                  <Dropdown>
                    <li>
                      <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                        <i className="las la-link text-xl"></i> Copy Link
                      </span>
                    </li>
                    <li>
                      <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                        <i className="las la-pencil-alt text-xl"></i> Edit
                      </span>
                    </li>
                    <li>
                      <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                        <i className="las la-trash-alt text-xl"></i> Delete
                      </span>
                    </li>
                  </Dropdown>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-end whitespace-nowrap">
          <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-5">
            <div className="flex gap-4 items-center">
              <p>Rows per page :</p>
              <select name="rows" id="rows" className="bg-transparent dark:bg-neutral-904">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
            <div className="f-center gap-4">
              <p>1-10 of 100</p>
              <button>
                <i className="las la-angle-left text-xl rtl:rotate-180"></i>
              </button>{' '}
              <button>
                <i className="las la-angle-right text-xl rtl:rotate-180"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Permissions
