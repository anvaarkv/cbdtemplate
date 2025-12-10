import BreadCrumb from '@/components/shared/BreadCrumb'
import CountrySelectMulti from '@/components/shared/CountrySelectMulti'
import CustomSelect from '@/components/shared/CustomSelect'
import Dropdown from '@/components/shared/Dropdown'
import PaginationCenter from '@/components/shared/PaginationCenter'
import { Slider } from '@mui/material'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const jobList = [
  {
    id: 1,
    isFav: false,
    title: 'Social Media Manager',
    date: '10 Mar 2024',
    salary: '$568',
    tags: ['Social Media', 'Marketing', 'Content Creation', 'Community'],
    desc: 'Were searching for a savvy Social Media Manager to develop and execute engaging social media campaigns that build our brand awareness.',
    location: 'Remote',
    expiry: '10 Days Left',
    experience: '2-4 Year Exp',
    companyName: 'Barone LLC.',
    CompanyLogo: '/images/company-logo.png',
    proposals: 78
  },
  {
    id: 2,
    isFav: false,
    title: 'UI/UX Designer',
    date: '12 Mar 2024',
    salary: '$725',
    tags: ['UI/UX', 'Web Design', 'Graphic Design', 'Prototyping'],
    desc: 'Were looking for an experienced UI/UX Designer to create intuitive and visually appealing user interfaces for our web applications.',
    location: 'San Francisco, CA',
    expiry: '8 Days Left',
    experience: '4-6 Year Exp',
    companyName: 'TechVentures Inc.',
    CompanyLogo: '/images/company-logo.png',
    proposals: 65
  },
  {
    id: 3,
    isFav: false,
    title: 'Front-End Developer',
    date: '15 Mar 2024',
    salary: '$895',
    tags: ['Front-End', 'React', 'JavaScript', 'HTML/CSS'],
    desc: 'We are seeking a skilled Front-End Developer to build and maintain responsive and performant web applications using modern frameworks.',
    location: 'New York, NY',
    expiry: '14 Days Left',
    experience: '3-5 Year Exp',
    companyName: 'CodeMasters Solutions',
    CompanyLogo: '/images/company-logo.png',
    proposals: 92
  },
  {
    id: 4,
    isFav: false,
    title: 'Digital Marketing Specialist',
    date: '18 Mar 2024',
    salary: '$625',
    tags: ['Digital Marketing', 'SEO', 'Email Marketing', 'Analytics'],
    desc: 'We are hiring a Digital Marketing Specialist to develop and execute effective digital marketing strategies to drive brand awareness and customer acquisition.',
    location: 'Remote',
    expiry: '12 Days Left',
    experience: '2-4 Year Exp',
    companyName: 'MarketPro Consultants',
    CompanyLogo: '/images/company-logo.png',
    proposals: 56
  },
  {
    id: 5,
    isFav: false,
    title: 'Software Engineer (Python)',
    date: '20 Mar 2024',
    salary: '$1025',
    tags: ['Python', 'Software Engineering', 'Data Analysis', 'Automation'],
    desc: 'We are looking for a talented Software Engineer with expertise in Python to develop scalable and efficient software solutions for our data-driven projects.',
    location: 'Boston, MA',
    expiry: '7 Days Left',
    experience: '5-7 Year Exp',
    companyName: 'DataTech Solutions',
    CompanyLogo: '/images/company-logo.png',
    proposals: 48
  },
  {
    id: 6,
    isFav: false,
    title: 'Content Writer',
    date: '22 Mar 2024',
    salary: '$475',
    tags: ['Content Writing', 'Copywriting', 'Blogging', 'SEO'],
    desc: 'We are seeking a skilled Content Writer to create engaging and SEO-optimized content for our website and marketing campaigns.',
    location: 'Remote',
    expiry: '15 Days Left',
    experience: '1-3 Year Exp',
    companyName: 'ContentMasters Inc.',
    CompanyLogo: '/images/company-logo.png',
    proposals: 72
  },
  {
    id: 7,
    isFav: false,
    title: 'Data Analyst',
    date: '25 Mar 2024',
    salary: '$825',
    tags: ['Data Analysis', 'SQL', 'Python', 'Tableau'],
    desc: 'We are looking for a Data Analyst to collect, analyze, and interpret complex data sets to drive data-driven decision-making for our organization.',
    location: 'San Jose, CA',
    expiry: '11 Days Left',
    experience: '3-5 Year Exp',
    companyName: 'DataInsights Corp.',
    CompanyLogo: '/images/company-logo.png',
    proposals: 38
  },
  {
    id: 8,
    isFav: false,
    title: 'Project Manager',
    date: '28 Mar 2024',
    salary: '$975',
    tags: ['Project Management', 'Agile', 'Scrum', 'Team Leadership'],
    desc: 'We are hiring an experienced Project Manager to lead cross-functional teams and ensure the successful delivery of complex projects within budget and timeline.',
    location: 'Chicago, IL',
    expiry: '6 Days Left',
    experience: '5-8 Year Exp',
    companyName: 'ProjectPro Solutions',
    CompanyLogo: '/images/company-logo.png',
    proposals: 62
  }
]
const JobList = () => {
  const [jobs, setJobs] = useState(jobList)
  const [filter, setFilter] = useState(false)
  const [rangeValue, setRangeValue] = useState<number[]>([20, 37])

  const handleRangeChange = (event: Event, newValue: number | number[]) => {
    setRangeValue(newValue as number[])
  }
  const handleFav = (id: number) => {
    const updatedJobs = jobs.map((job) => {
      if (job.id === id) {
        return { ...job, isFav: !job.isFav }
      }
      return job
    })
    setJobs(updatedJobs)
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Job List" items={['Pages', 'Job List']} />

      {/* Job List */}
      <div className="white-box">
        <div className="bb-dashed-n30 flex justify-between items-center">
          <h4>Job List</h4>
          <Link to="/create-job" className="btn-primary-outlined">
            <i className="las la-plus-circle text-xl"></i> New Job
          </Link>
        </div>

        <div className="bb-dashed-n30 flex flex-wrap gap-4 justify-between items-center">
          <form className="max-w-[337px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex">
            <input type="text" className="px-4 py-1.5 text-sm w-full bg-transparent" placeholder="Search..." />
            <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
              <i className="las la-search text-xl"></i>
            </button>
          </form>
          <div className="flex items-center gap-4">
            <button onClick={() => setFilter(!filter)} className="flex items-center gap-3 font-semibold">
              <i className="las la-filter text-lg"></i>
              Filter
            </button>
            <CustomSelect
              options={[
                { label: 'All', value: 'all' },
                { label: 'New', value: 'new' },
                { label: 'Old', value: 'old' }
              ]}
            />
          </div>
        </div>
        <div className="bb-dashed-n30 grid grid-cols-12 gap-4 xxl:gap-6">
          {jobs.map(({ id, isFav, CompanyLogo, companyName, date, desc, experience, expiry, location, proposals, salary, tags, title }) => (
            <div key={id} className="n20-box col-span-12 lg:col-span-6">
              <div className="flex gap-3 justify-between items-center mb-6">
                <h4 className="h4">{title}</h4>
                <div className="relative flex justify-center">
                  <Dropdown>
                    <li>
                      <Link to="/job-details" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                        {' '}
                        <i className="las la-eye text-xl"></i> View{' '}
                      </Link>
                    </li>
                    <li>
                      <Link to="/edit-job" className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                        {' '}
                        <i className="las la-pen text-xl"></i> Edit{' '}
                      </Link>
                    </li>
                    <li>
                      <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                        {' '}
                        <i className="las la-trash text-xl"></i> Delete{' '}
                      </span>
                    </li>
                  </Dropdown>
                </div>
              </div>
              <div className="flex justify-between flex-wrap gap-3 items-center bb-dashed-n40 w-full">
                <p className="m-text">
                  Posted Date: <span>{date}</span>
                </p>
                <div className="flex items-center gap-3">
                  <p className="xl-text">Fixed:</p>
                  <h5 className="text-primary-300">{salary}</h5>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4 lg:gap-6 flex-wrap mb-6">
                {tags.map((tag) => (
                  <span className="bg-secondary-300/10 rounded-xl text-secondary-300 font-medium py-1.5 px-3.5 inline-block" x-text="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mb-6" x-text="desc"></p>
              <div className="flex flex-wrap items-center gap-4 4xl:gap-5 mb-6 pb-6 bb-dashed-n40">
                <span className="flex items-center gap-2">
                  <i className="las shrink-0 la-lock"></i>
                  <span className="font-medium m-text">{expiry}</span>
                </span>
                <span className="text-primary text-xs max-[1136px]:hidden">•</span>
                <span className="flex items-center gap-2">
                  <i className="las shrink-0 la-map-marker-alt"></i>
                  <span className="font-medium m-text">{location}</span>
                </span>
                <span className="text-primary text-xs max-[1136px]:hidden">•</span>
                <span className="flex items-center gap-2">
                  <i className="las shrink-0 la-chart-bar"></i>
                  <span className="font-medium m-text">{experience}</span>
                </span>
                <span className="text-primary text-xs max-[1136px]:hidden">•</span>
                <span className="flex items-center gap-2">
                  <i className="las shrink-0 la-user"></i>
                  <span className="font-medium m-text">{proposals} Proposals</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-4 justify-between">
                <a href="#" className="flex items-center gap-3">
                  <img src={CompanyLogo} width="40" height="40" alt="company logo" />
                  <span className="l-text font-medium">{companyName}</span>
                </a>
                <div className="flex gap-4 items-center">
                  <button onClick={() => handleFav(id)} className="size-11 f-center rounded-full border text-primary-300 border-primary-300">
                    {isFav ? <i className="las la-heart text-xl"></i> : <i className="lar la-heart text-xl"></i>}
                  </button>
                  <a href="#" className="btn-primary-outlined xl:py-2">
                    Send Proposal
                    <i className="las la-arrow-right text-xl"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* //   <!-- pagination --> */}
        <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />

        {/* //   <!-- job filter --> */}
        {filter && (
          <>
            <div onClick={() => setFilter(false)} className="inset-0 fixed bg-black bg-opacity-60 duration-300 z-[29]"></div>
            <div className="w-[312px] duration-300 fixed h-full top-0 right-0 z-30 p-4 md:p-6 lg:p-8 bg-neutral-0 dark:bg-neutral-904 overflow-y-auto custom-scrollbar">
              <div className="flex justify-between items-center pb-4 lg:pb-6 mb-4 lg:mb-6 border-b border-dashed border-neutral-40 dark:border-neutral-500">
                <h4 className="text-2xl font-semibold">Filters</h4>
                <div className="flex gap-4 items-center shrink-0 text-2xl">
                  <button>
                    <i className="las la-redo-alt"></i>
                  </button>
                  <button>
                    <i className="las la-times"></i>
                  </button>
                </div>
              </div>
              <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex mb-7 lg:mb-10">
                <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
                <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                  <i className="las la-search text-2xl"></i>
                </button>
              </form>

              {/* // <!-- Employment types --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <p className="l-text font-medium mb-6">Employment Types</p>
                <ul className="flex flex-col gap-3">
                  <li>
                    <label htmlFor="fulltime" className="option">
                      <input type="checkbox" id="fulltime" aria-checked="true" defaultChecked />
                      <span className="checkbox default"></span>
                      Full-Time
                    </label>
                  </li>
                  <li>
                    <label htmlFor="parttime" className="option">
                      <input type="checkbox" id="parttime" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Part-Time
                    </label>
                  </li>
                  <li>
                    <label htmlFor="ondemand" className="option">
                      <input type="checkbox" id="ondemand" aria-checked="true" />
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

              {/* // <!-- Experience --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <p className="l-text font-medium mb-6">Experience</p>
                <ul className="flex flex-col gap-3">
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="all" name="gender" defaultChecked />
                      <label htmlFor="all">All</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="no" name="gender" />
                      <label htmlFor="no">No Experience</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="1" name="gender" />
                      <label htmlFor="1">1 year exp</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="2" name="gender" />
                      <label htmlFor="2">2 year exp</label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-radio">
                      <input type="radio" id="3" name="gender" />
                      <label htmlFor="3"> &gt; 3 year exp</label>
                    </div>
                  </li>
                </ul>
              </div>

              {/* // <!-- Roles --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <p className="l-text font-medium mb-6">Roles</p>
                <CustomSelect
                  options={[
                    { label: 'Web Developer', value: 'web-developer' },
                    { label: 'UI/UX Designer', value: 'ui-ux-designer' },
                    { label: 'Data Analyst', value: 'data-analyst' },
                    { label: 'Project Manager', value: 'project-manager' },
                    { label: 'Software Engineer', value: 'software-engineer' },
                    { label: 'Content Writer', value: 'content-writer' },
                    { label: 'Security Analyst', value: 'security-analyst' },
                    { label: 'System Analyst', value: 'system-analyst' }
                  ]}
                />
              </div>

              {/* // <!-- Locations --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <p className="l-text font-medium mb-6">Locations</p>
                <CountrySelectMulti />
              </div>

              {/* // <!-- pricing scale --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <p className="l-text font-medium mb-6">Pricing Scale</p>

                <Slider getAriaLabel={() => 'Temperature range'} value={rangeValue} onChange={handleRangeChange} valueLabelDisplay="auto" />
                <div className="rounded-lg bg-neutral-0 mt-3 dark:bg-neutral-904 flex justify-center">
                  <p className="m-text">
                    <span className="font-medium">$ {rangeValue[0]}</span>
                  </p>
                  <span>-</span>
                  <p className="m-text">
                    <span className="font-medium">$ {rangeValue[1]}</span>
                  </p>
                </div>
              </div>

              {/* // <!-- Benefits --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <p className="l-text font-medium mb-6">Benefits</p>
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

              {/* // <!-- reset button --> */}
              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500">
                <button className="w-full btn-primary">
                  <i className="las la-redo-alt"></i> Reset Filters
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default JobList
