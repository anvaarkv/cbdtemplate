import BreadCrumb from '@/components/shared/BreadCrumb'
import CountrySelectMulti from '@/components/shared/CountrySelectMulti'
import CustomSelect from '@/components/shared/CustomSelect'
import PhotoUpload from '@/components/upload/PhotoUpload'
import { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const CreateJob = () => {
  const [value, setValue] = useState('')
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Create Job" items={['Jobs', 'Create']} />

      {/* Create Job Form */}
      <div className="white-box">
        <h4 className="bb-dashed-n30">Create a new Job</h4>
        <div className="flex flex-col gap-4 xxl:gap-6">
          <div>
            <h5 className="mb-2">Details</h5>
            <p className="s-text mb-5 xl:mb-8">Title, short description, image...</p>
            <div className="form-input mb-4 xl:mb-6">
              <input type="text" id="post_name" placeholder="Name" />
              <label htmlFor="post_name">Job Title</label>
            </div>

            <p className="l-text font-medium mb-4">Content</p>
            <section className="mb-4 xl:mb-6 min-h-[180px]">
              <ReactQuill theme="snow" value={value} onChange={setValue} />
            </section>
            <p className="l-text font-medium mb-4">Cover Image</p>
            <PhotoUpload />
          </div>

          <div>
            <h5 className="mb-2">Properties</h5>
            <p className="s-text mb-4 xl:mb-6">Additional functions and attributes...</p>
            <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6">
              {/* <!-- employment type --> */}
              <div className="col-span-2">
                <p className="l-text font-medium mb-4">Employment type</p>
                <ul className="flex flex-wrap gap-5">
                  <li>
                    <label htmlFor="full_time" className="option">
                      <input type="checkbox" id="full_time" aria-checked="true" defaultChecked />
                      <span className="checkbox default"></span>
                      Full Time
                    </label>
                  </li>
                  <li>
                    <label htmlFor="part_time" className="option">
                      <input type="checkbox" id="part_time" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Part Time
                    </label>
                  </li>
                  <li>
                    <label htmlFor="on_demand" className="option">
                      <input type="checkbox" id="on_demand" aria-checked="true" />
                      <span className="checkbox default"></span>
                      On Demand
                    </label>
                  </li>
                  <li>
                    <label htmlFor="negotiable" className="option">
                      <input type="checkbox" id="negotiable" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Negotiable
                    </label>
                  </li>
                </ul>
              </div>
              {/* <!-- Experience --> */}
              <div className="col-span-2">
                <p className="l-text font-medium mb-4">Experience</p>
                <ul className="flex flex-wrap gap-4">
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="all" name="experience" defaultChecked />
                      <label htmlFor="all">All</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="0" name="experience" />
                      <label htmlFor="0">No Experience</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="1" name="experience" />
                      <label htmlFor="1">1 year exp</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="2" name="experience" />
                      <label htmlFor="2">2 year exp</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="3" name="experience" />
                      <label htmlFor="3"> &gt; 3 year exp</label>
                    </div>
                  </li>
                </ul>
              </div>

              {/* <!-- Select Roles --> */}
              <div className="relative col-span-2">
                <CustomSelect
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Hr Manager', value: 'hr_manager' },
                    { label: 'Software Engineer', value: 'software_engineer' },
                    { label: 'Product Manager', value: 'product_manager' },
                    { label: 'Data Scientist', value: 'data_scientist' },
                    { label: 'UX/UI Designer', value: 'ux_ui_designer' },
                    { label: 'Marketing Specialist', value: 'marketing_specialist' },
                    { label: 'Financial Analyst', value: 'financial_analyst' },
                    { label: 'Sales Representative', value: 'sales_representative' },
                    { label: 'Customer Service Specialist', value: 'customer_service_specialist' },
                    { label: 'Project Manager', value: 'project_manager' },
                    { label: 'IT Support Specialist', value: 'it_support_specialist' },
                    { label: 'Database Administrator', value: 'database_administrator' },
                    { label: 'Network Administrator', value: 'network_administrator' },
                    { label: 'Security Analyst', value: 'security_analyst' },
                    { label: 'Software Developer', value: 'software_developer' },
                    { label: 'Web Developer', value: 'web_developer' },
                    { label: 'Mobile App Developer', value: 'mobile_app_developer' }
                  ]}
                  placeholder="Select Role"
                />
              </div>

              {/* <!-- Skills --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti={true}
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Html', value: 'html' },
                    { label: 'Css', value: 'css' },
                    { label: 'JavaScript', value: 'javascript' },
                    { label: 'React', value: 'react' },
                    { label: 'Node.js', value: 'node.js' },
                    { label: 'Express', value: 'express' },
                    { label: 'MongoDB', value: 'mongodb' },
                    { label: 'MySQL', value: 'mysql' },
                    { label: 'PostgreSQL', value: 'postgresql' },
                    { label: 'PHP', value: 'php' },
                    { label: 'Ruby on Rails', value: 'ruby_on_rails' },
                    { label: 'Python', value: 'python' },
                    { label: 'Java', value: 'java' },
                    { label: 'C#', value: 'c#' },
                    { label: 'C++', value: 'c++' },
                    { label: 'Swift', value: 'swift' },
                    { label: 'Kotlin', value: 'kotlin' },
                    { label: 'Go', value: 'go' }
                  ]}
                />
              </div>

              {/* <!-- Work Schedule --> */}
              <div className="col-span-2">
                <CustomSelect
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Full Time', value: 'full_time' },
                    { label: 'Part Time', value: 'part_time' },
                    { label: 'On Demand', value: 'on_demand' },
                    { label: 'Remote', value: 'remote' },
                    { label: 'Hybrid', value: 'hybrid' }
                  ]}
                  placeholder="Select Work Schedule"
                />
              </div>

              {/* <!-- locations --> */}
              <div className="col-span-2">
                <CountrySelectMulti controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500" />
              </div>
              {/* <!-- Meta title --> */}
              <div className="form-input col-span-2">
                <input type="date" id="meta_title" placeholder="Meta Title" />
                <label htmlFor="meta_title">Expired</label>
              </div>

              {/* <!-- Salary Count --> */}
              <div className="relative col-span-2">
                <CustomSelect
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Daily', value: 'daily' },
                    { label: 'Weekly', value: 'weekly' },
                    { label: 'Monthly', value: 'monthly' }
                  ]}
                  placeholder="Select Salary Count"
                />
              </div>

              <div className="col-span-2 relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Salary
                </label>
                <span className="text-lg font-medium text-neutral-80">$</span>
                <input type="number" placeholder="0.00" className="w-full bg-transparent py-3 lg:py-4" />
              </div>

              <div className="col-span-2">
                <label htmlFor="negotiable-salary" className="switch flex">
                  <input id="negotiable-salary" type="checkbox" />
                  <span className="inner primary"></span>
                  Salary is Negotiable
                </label>
              </div>
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500 col-span-2">
                <p className="l-text font-medium mb-6">Benefits</p>
                <div className="flex gap-3 sm:gap-20 flex-col sm:flex-row">
                  <ul className="flex flex-col gap-3">
                    <li>
                      <label htmlFor="freepark" className="option">
                        <input type="checkbox" id="freepark" aria-checked="true" defaultChecked />
                        <span className="checkbox default"></span>
                        Free Parking
                      </label>
                    </li>
                    <li>
                      <label htmlFor="bonuscommission" className="option">
                        <input type="checkbox" id="bonuscommission" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Bonus Commission
                      </label>
                    </li>
                    <li>
                      <label htmlFor="travel" className="option">
                        <input type="checkbox" id="travel" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Travel
                      </label>
                    </li>
                    <li>
                      <label htmlFor="device" className="option">
                        <input type="checkbox" id="device" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Device Support
                      </label>
                    </li>
                    <li>
                      <label htmlFor="health" className="option">
                        <input type="checkbox" id="health" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Health Care
                      </label>
                    </li>
                    <li>
                      <label htmlFor="training" className="option">
                        <input type="checkbox" id="training" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Training
                      </label>
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <label htmlFor="retirement" className="option">
                        <input type="checkbox" id="retirement" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Retirement Plans
                      </label>
                    </li>
                    <li>
                      <label htmlFor="paidoff" className="option">
                        <input type="checkbox" id="paidoff" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Paid Time Off
                      </label>
                    </li>
                    <li>
                      <label htmlFor="flexible" className="option">
                        <input type="checkbox" id="flexible" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Flexible Work Schedule
                      </label>
                    </li>
                    <li>
                      <label htmlFor="health-insurance" className="option">
                        <input type="checkbox" id="health-insurance" aria-checked="true" />
                        <span className="checkbox default"></span>
                        Health Insurance
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-span-2">
                <label htmlFor="publish" className="switch flex">
                  <input id="publish" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                  Publish
                </label>
              </div>
            </div>
          </div>

          <div className="col-span-2 flex gap-4">
            <button className="btn-primary">Create Job</button>
            <button className="btn-primary-outlined">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateJob
