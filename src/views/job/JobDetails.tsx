import BreadCrumb from '@/components/shared/BreadCrumb'
import PaginationCenter from '@/components/shared/PaginationCenter'
import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const candidates = [
  {
    id: 1,
    name: 'Devon Lane',
    avatar: '/images/avatar/avatar-big-1.png',
    designation: 'Software Engineer'
  },
  {
    id: 2,
    name: 'George Washington',
    avatar: '/images/avatar/avatar-big-2.png',
    designation: 'UI/UX Designer'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: '/images/avatar/avatar-big-3.png',
    designation: 'Product Manager'
  },
  {
    id: 4,
    name: 'Michael Johnson',
    avatar: '/images/avatar/avatar-big-4.png',
    designation: 'Data Analyst'
  },
  {
    id: 5,
    name: 'Sarah Thompson',
    avatar: '/images/avatar/avatar-big-5.png',
    designation: 'Project Manager'
  },
  {
    id: 6,
    name: 'David Wilson',
    avatar: '/images/avatar/avatar-big-1.png',
    designation: 'Front-end Developer'
  },
  {
    id: 7,
    name: 'Jessica Anderson',
    avatar: '/images/avatar/avatar-big-2.png',
    designation: 'Marketing Specialist'
  },
  {
    id: 8,
    name: 'Christopher Martinez',
    avatar: '/images/avatar/avatar-big-3.png',
    designation: 'Business Analyst'
  },
  {
    id: 9,
    name: 'Ashley Davis',
    avatar: '/images/avatar/avatar-big-4.png',
    designation: 'Quality Assurance'
  },
  {
    id: 10,
    name: 'Emily Rodriguez',
    avatar: '/images/avatar/avatar-big-3.png',
    designation: 'Product Manager'
  },
  {
    id: 11,
    name: 'Michael Johnson',
    avatar: '/images/avatar/avatar-big-4.png',
    designation: 'Data Analyst'
  },
  {
    id: 12,
    name: 'Sarah Thompson',
    avatar: '/images/avatar/avatar-big-5.png',
    designation: 'Project Manager'
  },
  {
    id: 13,
    name: 'David Wilson',
    avatar: '/images/avatar/avatar-big-1.png',
    designation: 'Front-end Developer'
  },
  {
    id: 14,
    name: 'Jessica Anderson',
    avatar: '/images/avatar/avatar-big-2.png',
    designation: 'Marketing Specialist'
  },
  {
    id: 15,
    name: 'Christopher Martinez',
    avatar: '/images/avatar/avatar-big-3.png',
    designation: 'Business Analyst'
  },
  {
    id: 16,
    name: 'Ashley Davis',
    avatar: '/images/avatar/avatar-big-4.png',
    designation: 'Quality Assurance'
  }
]
const JobDetails = () => {
  const [activeTab, setActiveTab] = useState('content')
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Job Details" items={['Job', 'Details']} />

      {/* <!-- job details -->/ */}
      <div className="white-box">
        <div className="flex justify-between flex-wrap gap-4 items-center bb-dashed-n30">
          <h4>Job Details</h4>
          <div className="flex items-center gap-4 xxl:gap-6">
            <Link to="/job-details" className="size-11 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-40 dark:hover:bg-neutral-500 duration-300">
              <i className="las la-external-link-alt"></i>
            </Link>
            <Link to="/edit-job" className="size-11 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-40 dark:hover:bg-neutral-500 duration-300">
              <i className="las la-pen"></i>
            </Link>
          </div>
        </div>

        <div className="bb-dashed-n30">
          <div className="col-span-12 flex flex-wrap gap-4 max-w-max rounded-lg sm:rounded-full border border-neutral-30 p-3 dark:border-neutral-500">
            {['content', 'candidate'].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-full px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === tab ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903 border-neutral-30 dark:border-neutral-500'}`}>
                {tab === 'content' ? 'Job Details' : 'Candidates'}
              </button>
            ))}
          </div>
          {/* <!-- Blog Details --> */}
        </div>
        {activeTab === 'content' ? (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            <div className="col-span-12 lg:col-span-7 xxl:col-span-8">
              <div className="n20-box">
                <div className="bb-dashed-n40 flex flex-wrap gap-4 justify-between items-center">
                  <div className="flex items-center gap-2 sm:gap-4">
                    <h6>Share -</h6>
                    <ul className="flex gap-3 sm:gap-4">
                      <li>
                        <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-pinterest"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-300/10 border border-neutral-30 dark:border-neutral-500">Published</span>
                </div>
                <h2 className="mb-6">Chat GPT API developer</h2>
                <p className="m-text mb-6 xl:mb-8">I need a Python script that extract a PDF document information. And then we can use this information to create multiple choice question using CHAT GPT. At the moment we are doing next steps: 1- Use to enter de PDF file. And then we ask to chatpdf to generate question from 5 to five.</p>
                <div className="bb-dashed-n40 xxl:mb-8 xxl:pb-8">
                  <img src="/images/job-poster.png" className="rounded-xl" alt="" />
                </div>
                <h3 className="bb-dashed-n40">
                  Job Title : <span className="text-primary-300 h3">AI Engineer</span>
                </h3>
                <h4 className="mb-4 xl:mb-6">Skills Required :</h4>
                <div className="flex flex-wrap items-center gap-3 lg:gap-4 bb-dashed-n40">
                  <span className="bg-secondary-300/10 text-xs rounded-md text-secondary-300 font-medium py-1.5 px-3.5 inline-block">Python</span>
                  <span className="bg-secondary-300/10 text-xs rounded-md text-secondary-300 font-medium py-1.5 px-3.5 inline-block">Software Architechture</span>
                  <span className="bg-secondary-300/10 text-xs rounded-md text-secondary-300 font-medium py-1.5 px-3.5 inline-block">API Integration</span>
                  <span className="bg-secondary-300/10 text-xs rounded-md text-secondary-300 font-medium py-1.5 px-3.5 inline-block">OpenAI</span>
                  <span className="bg-secondary-300/10 text-xs rounded-md text-secondary-300 font-medium py-1.5 px-3.5 inline-block">HTML</span>
                </div>
                <h4 className="mb-4 xl:mb-6">Benefits</h4>
                <div className="flex flex-wrap items-center gap-3 lg:gap-4 bb-dashed-n40">
                  <span className="bg-success-300/10 text-xs rounded-xl text-success-300 font-medium py-1.5 px-3.5 inline-block">Free Parking</span>
                  <span className="bg-success-300/10 text-xs rounded-xl text-success-300 font-medium py-1.5 px-3.5 inline-block">Bonus Commission</span>
                  <span className="bg-success-300/10 text-xs rounded-xl text-success-300 font-medium py-1.5 px-3.5 inline-block">Travel</span>
                </div>
                <h5 className="mb-6">Responsibilities :</h5>
                <ul className="space-y-4 list-disc marker:text-primary-300 ltr:pl-5 rtl:pr-5 bb-dashed-n40 xxl:mb-8 xxl:pb-8">
                  <li>Develop, implement, and deploy AI models and algorithms for various applications.</li>
                  <li>Collect, preprocess, and analyze large datasets to train and validate AI models.</li>
                  <li>Design and optimize machine learning pipelines and workflows.</li>
                  <li>Explore and experiment with new AI techniques and algorithms to improve model performance.</li>
                  <li>Collaborate with cross-functional teams to understand business needs and translate them into AI solutions.</li>
                  <li>Apply natural language processing (NLP) and computer vision techniques to extract insights from unstructured data.</li>
                  <li>Implement and deploy AI models on production systems, ensuring scalability and performance.</li>
                </ul>
                <h5 className="mb-6">Requirements :</h5>
                <ul className="space-y-4 list-disc marker:text-primary-300 ltr:pl-5 rtl:pr-5 mb-5 xl:mb-8">
                  <li>Bachelor's or Master's degree in Computer Science, Data Science, or a related field.</li>
                  <li>Strong knowledge of machine learning algorithms, statistical modeling, and AI techniques.</li>
                  <li>Proficiency in programming languages such as Python, R, or Java.</li>
                  <li>Experience with machine learning frameworks and libraries such as TensorFlow, PyTorch, or scikit-learn.</li>
                  <li>Solid understanding of data preprocessing, feature engineering, and model evaluation techniques.</li>
                  <li>Familiarity with deep learning architectures and frameworks.</li>
                  <li>Experience with cloud platforms (e.g., AWS, Azure, GCP) for training and deploying AI models.</li>
                </ul>
                <p className="bb-dashed-n40 xxl:mb-8 xxl:pb-8">This job requirement provides a comprehensive overview of the skills, qualifications, and responsibilities expected from an AI Engineer. The specific requirements may vary depending on the organization and the nature of the AI projects involved.</p>
                <div className="flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center flex-wrap gap-3">
                    <h6 className="flex items-center gap-2">
                      Tag <i className="las la-arrow-right text-xl"></i>
                    </h6>
                    <div className="flex flex-wrap gap-4">
                      <span className="rounded-3xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 px-5 py-2"> Machine Learning </span>
                      <span className="rounded-3xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 px-5 py-2">AI Chatbot </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4">
                    <h6>Share -</h6>
                    <ul className="flex gap-2 sm:gap-4">
                      <li>
                        <a className="size-8 f-center text-lg rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 f-center text-lg rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 f-center text-lg rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a className="size-8 f-center text-lg rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                          <i className="lab la-pinterest"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 xxl:col-span-4 space-y-4 xxl:space-y-6">
              <div className="n20-box space-y-4 xxl:space-y-7">
                <div className="flex items-start gap-4 xxl:gap-6">
                  <span className="size-12 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-success-300/10 text-success-300 text-xl">
                    <i className="las la-calendar-alt text-2xl"></i>
                  </span>
                  <div>
                    <p className="m-text font-medium mb-3">Date Posted</p>
                    <p className="xl-text font-medium">24/03/24</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 xxl:gap-6">
                  <span className="size-12 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-secondary-300/10 text-secondary-300 text-xl">
                    <i className="las la-calendar-check text-2xl"></i>
                  </span>
                  <div>
                    <p className="m-text font-medium mb-3">Expiration Date</p>
                    <p className="xl-text font-medium">24/05/24</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 xxl:gap-6">
                  <span className="size-12 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-warning-300/10 text-warning-300 text-xl">
                    <i className="las la-clock text-2xl"></i>
                  </span>
                  <div>
                    <p className="m-text font-medium mb-3">Employment Type</p>
                    <p className="xl-text font-medium">Part Time</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 xxl:gap-6">
                  <span className="size-12 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-error-300/10 text-error-300 text-xl">
                    <i className="las la-wallet text-2xl"></i>
                  </span>
                  <div>
                    <p className="m-text font-medium mb-3">Offered Salary</p>
                    <p className="xl-text font-medium">Negotiable</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 xxl:gap-6">
                  <span className="size-12 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-info-300/10 text-info-300 text-xl">
                    <i className="las la-chart-bar text-2xl"></i>
                  </span>
                  <div>
                    <p className="m-text font-medium mb-3">Experience</p>
                    <p className="xl-text font-medium">1 Year Exp</p>
                  </div>
                </div>
              </div>
              <div className="n20-box">
                <div className="size-[150px] flex items-center rounded-full justify-center border border-neutral-40 dark:border-neutral-500 relative mb-8">
                  <img src="/images/company-logo-big.png" width="120" height="120" className="rounded-full" alt="" />
                  <span className="bg-primary-300 grid place-items-center rounded-full border-2 border-neutral-0 dark:border-neutral-904 absolute bottom-4 right-1 size-8">
                    <i className="las la-check text-lg text-neutral-0"></i>
                  </span>
                </div>
                <h4 className="mb-3">Binford Ltd.</h4>
                <p className="m-text mb-5">Member since December 31, 2020</p>
                <ul className="flex gap-4 bb-dashed-n40">
                  <li>
                    <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a className="size-8 f-center text-xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-pinterest"></i>
                    </a>
                  </li>
                </ul>
                <div className="overflow-x-auto">
                  <table className="w-full whitespace-nowrap">
                    <tr>
                      <td className="py-4 m-text min-w-40">Email Address</td>
                      <td className="py-4 m-text font-medium">demo@example.com</td>
                    </tr>
                    <tr>
                      <td className="py-4 m-text min-w-40">Phone Number</td>
                      <td className="py-4 m-text font-medium">(225) 555-0118</td>
                    </tr>
                    <tr>
                      <td className="py-4 m-text min-w-40">Address</td>
                      <td className="py-4 m-text font-medium">4140 Parker Rd. Allentown, New Mexico 31134</td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            {candidates.map(({ id, name, avatar, designation }) => (
              <div key={id} className="col-span-12 md:col-span-6 xl:col-span-4 xxl:col-span-3 n20-box relative text-center">
                <button className="absolute top-6 right-6 size-9 rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-600">
                  <VerticalOptions />
                </button>
                <div className="size-20 rounded-full relative mb-6 mx-auto">
                  <img src={avatar} width="80" className="rounded-full border-2 border-neutral-30 dark:border-neutral-500" alt="" />
                  <span className="size-5 f-center text-neutral-0 bg-primary-300 border border-neutral-0 dark:border-neutral-904 rounded-full absolute bottom-0 right-0">
                    <i className="las la-check text-sm"></i>
                  </span>
                </div>
                <h5 className="mb-2">{name}</h5>
                <p className="s-text mb-6">{designation}</p>
                <div className="flex justify-center gap-4">
                  <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-success-300/10 text-success-300 text-xl">
                    <i className="las la-phone-volume text-xl"></i>
                  </a>
                  <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-secondary-300/10 text-secondary-300 text-xl">
                    <i className="lab la-facebook-messenger text-xl"></i>
                  </a>
                  <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-warning-300/10 text-warning-300 text-xl">
                    <i className="las la-envelope text-xl"></i>
                  </a>
                  <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-error-300/10 text-error-300 text-xl">
                    <i className="las la-cloud-download-alt text-xl"></i>
                  </a>
                </div>
              </div>
            ))}
            <div className="col-span-12">
              <PaginationCenter buttonClass="hover:bg-primary-300 hover:border-primary-300 hover:!text-neutral-0 border-primary-300 !text-primary-300" activeButtonClass="bg-primary-300 border-primary-300 !text-neutral-0" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default JobDetails
