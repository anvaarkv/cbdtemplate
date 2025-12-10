import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const candidatesList = [
  { id: 1, name: 'Taylor Otwell', avatar: '/images/avatar/avatar-big-1.png', guests: 4, approved: false },
  { id: 2, name: 'Jane Cooper', avatar: '/images/avatar/avatar-big-2.png', guests: 2, approved: true },
  { id: 3, name: 'Jennie Willingson', avatar: '/images/avatar/avatar-big-3.png', guests: 3, approved: false },
  { id: 4, name: 'Michael Doglas', avatar: '/images/avatar/avatar-big-4.png', guests: 1, approved: true },
  { id: 5, name: 'Theresa Webb', avatar: '/images/avatar/avatar-big-5.png', guests: 5, approved: false },
  { id: 6, name: 'Kristin Watson', avatar: '/images/avatar/avatar-big-6.png', guests: 2, approved: true },
  { id: 7, name: 'David Kendrick', avatar: '/images/avatar/avatar-big-1.png', guests: 4, approved: false },
  { id: 8, name: 'Emily Andrews', avatar: '/images/avatar/avatar-big-2.png', guests: 3, approved: true },
  { id: 9, name: 'Brandon Munoz', avatar: '/images/avatar/avatar-big-3.png', guests: 2, approved: false },
  { id: 10, name: 'Samantha Phillips', avatar: '/images/avatar/avatar-big-4.png', guests: 4, approved: true },
  { id: 11, name: 'Christopher Rice', avatar: '/images/avatar/avatar-big-5.png', guests: 1, approved: false },
  { id: 12, name: 'Natalie Cole', avatar: '/images/avatar/avatar-big-6.png', guests: 3, approved: true },
  { id: 13, name: 'Daniel Robertson', avatar: '/images/avatar/avatar-big-1.png', guests: 2, approved: false },
  { id: 14, name: 'Jessica Morgan', avatar: '/images/avatar/avatar-big-2.png', guests: 5, approved: true },
  { id: 15, name: 'Matthew Anderson', avatar: '/images/avatar/avatar-big-3.png', guests: 4, approved: false }
]

const TourDetails = () => {
  const [activeTab, setActiveTab] = useState('Tour Content')
  const [candidates, setCandidates] = useState(candidatesList)
  const handleApprove = (id: number) => {
    const updatedCandidates = candidates.map((candidate) => {
      if (candidate.id === id) {
        return { ...candidate, approved: true }
      }
      return candidate
    })
    console.log(updatedCandidates)
    setCandidates(updatedCandidates)
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Tour Details" items={['Tour', 'Details']} />

      <div className="white-box">
        <div className="flex justify-between flex-wrap gap-4 items-center bb-dashed-n30">
          <h4>Tour Details</h4>
          <div className="flex items-center gap-4 xxl:gap-6">
            <Link to="/tour-details" className="size-11 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-40 dark:hover:bg-neutral-500 duration-300">
              <i className="las la-external-link-alt"></i>
            </Link>
            <Link to="/edit-tour" className="size-11 rounded-full f-center bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-40 dark:hover:bg-neutral-500 duration-300">
              <i className="las la-pen"></i>
            </Link>
            <div className="w-[140px] relative">
              <CustomSelect
                options={[
                  { label: 'Published', value: 'published' },
                  { label: 'Draft', value: 'draft' }
                ]}
                defaultValue={{ label: 'Published', value: 'published' }}
              />
            </div>
          </div>
        </div>

        <div className="bb-dashed-n30">
          <div className="col-span-12 flex flex-wrap gap-4 rounded-xl max-w-max sm:rounded-full border border-neutral-30 p-3 dark:border-neutral-500">
            {['Tour Content', 'Booker'].map((tab, index) => (
              <button onClick={() => setActiveTab(tab)} key={index} className={`rounded-full px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab == tab ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}>
                {tab}
              </button>
            ))}
          </div>
          {/* <!-- Tour Details --> */}
        </div>
        {activeTab === 'Tour Content' ? (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            <div className="col-span-12 lg:col-span-7 xxl:col-span-8">
              <div className="n20-box !p-2 xl:!p-6">
                <img src="/images/tour/tour-big.png" className="rounded-xl mb-5 xxl:mb-8" alt="" />

                <div className="bb-dashed-n40 flex flex-wrap gap-3 justify-between items-center">
                  <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-300/10 border font-medium border-neutral-30 dark:border-neutral-500">Published</span>
                  <p className="s-text">Posted date: 12 Mar 2024 9:02 AM</p>
                </div>
                <h2 className="mb-6">The Great Barrier Reef, Australia</h2>
                <p className="m-text bb-dashed-n40 xxl:pb-8 xxl:mb-8">
                  The Great Barrier Reef is the world's largest coral reef system, composed of over 2,900 individual reefs and 900 islands stretching for over 2,300 kilometres (1,400 mi) over an area of approximately 344,400 square kilometres (133,000 sq mi). The reef is located in the Coral Sea, off the coast of Queensland, Australia. The Great Barrier Reef can be seen from outer space and is the
                  world's biggest single structure made by living organisms. This reef structure is composed of and built by billions of tiny organisms, known as coral polyps. It supports a wide diversity of life and was selected as a World Heritage Site in 1981. CNN labelled it one of the seven natural wonders of the world.
                </p>

                <div className="bb-dashed-n40">
                  <h3 className="mb-5">Description</h3>
                  <p className="m-text">
                    The Great Barrier Reef is home to a wide variety of marine life, including over 1,500 species of fish, 411 species of hard corals, and 134 species of sharks and rays. The reef is also an important breeding ground for many species of sea turtles and whales. The Great Barrier Reef is a popular tourist destination, and there are many ways to experience it. Visitors can go
                    snorkeling or scuba diving to see the coral reefs up close, or they can take a boat tour to see the reef from above the water. There are also a number of islands within the Great Barrier Reef that can be visited, such as Whitsunday Island and Hamilton Island.
                  </p>
                </div>

                <h5 className="mb-6">Highlights : :</h5>
                <ul className="space-y-4 list-disc marker:text-primary-300 ltr:pl-5 rtl:pr-5 bb-dashed-n40 xxl:mb-8 xxl:pb-8">
                  <li>World's Largest Coral Reef System: Spanning over 2,300 kilometers (1,400 miles), it's the biggest structure made.</li>
                  <li>Unbelievable Biodiversity: Home to over 1,500 fish species, 411 hard coral varieties, and 134 species of sharks and rays. </li>
                  <li>Tourist Paradise: Offers snorkeling, scuba diving, boat tours, and island getaways like Whitsunday and Hamilton Island.</li>
                  <li>Natural Wonder: A UNESCO World Heritage Site and one of the Seven Natural Wonders of the World, visible from outer space!</li>
                  <li>Climate Change: Rising water temperatures are causing coral bleaching.</li>
                  <li>Pollution: From agriculture, runoff, and development, it harms the reef's health.</li>
                  <li>Overfishing: Depleting fish populations disrupts the reef's delicate ecosystem.</li>
                </ul>

                <h6 className="mb-6">Services :</h6>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 xxl:grid-cols-3 xxxl:grid-cols-3 gap-4 bb-dashed-n40 xxl:mb-8 xxl:pb-8">
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Audio Guide
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Gratuities
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Private Tour
                  </div>

                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Lunch
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Professional Guide
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Entrance Fee
                  </div>

                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Special activities
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Food and drinks
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="las la-check-circle text-primary-300 text-xl"></i>
                    Pick-up and drop off
                  </div>
                </div>

                <div className="bb-dashed-n40 xxl:mb-8 xxl:pb-8">
                  <h6 className="mb-6">Program :</h6>
                  <p className="s-text font-semibold mb-4">Day 1</p>
                  <p className="m-text mb-6">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                  </p>
                  <p className="s-text font-semibold mb-4">Day 2</p>
                  <p className="m-text mb-6">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                  </p>
                  <p className="s-text font-semibold mb-4">Day 3</p>
                  <p className="m-text mb-6 lg:mb-8">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                  </p>
                  <p>There are a number of efforts underway to protect the Great Barrier Reef. The Australian government has established a number of marine parks to protect the reef from fishing and other activities.</p>
                </div>

                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h6 className="flex items-center gap-2">
                      Tag <i className="las la-arrow-left text-xl"></i>
                    </h6>
                    <div className="flex flex-wrap gap-3 sm:gap-4">
                      <span className="rounded-3xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 px-3 sm:px-5 py-2"> Travel </span>
                      <span className="rounded-3xl bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 px-3 sm:px-5 py-2">Mountain </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <h6>Share -</h6>
                    <ul className="flex gap-3 sm:gap-4">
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
              <div className="n20-box">
                <h4 className="bb-dashed-n40">Tour Info</h4>
                <div className="space-y-4 xxl:space-y-7">
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-success-300 text-xl">
                      <i className="las la-calendar-alt text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Available</p>
                      <p className="xl-text font-medium">12 Mar 2024 - 20 Mar 2024</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-secondary-300 text-xl">
                      <i className="las la-user text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Contact name</p>
                      <p className="xl-text font-medium">Courtney Henry</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-warning-300 text-xl">
                      <i className="las la-clock text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Durations</p>
                      <p className="xl-text font-medium">4 Days 3 nights</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-error-300 text-xl">
                      <i className="las la-phone-volume text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Contact phones</p>
                      <p className="xl-text font-medium">(405) 555-0128</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-info-300 text-xl">
                      <i className="las la-map-marker-alt text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Location</p>
                      <p className="xl-text font-medium">Australia</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-success-300 text-xl">
                      <i className="las la-wallet text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Cost</p>
                      <p className="xl-text font-medium">$85.45</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-warning-300 text-xl">
                      <i className="las la-star text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Reviews</p>
                      <p className="xl-text font-medium">
                        4.9 <span className="text-neutral-100 font-normal">(4.9k)</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <span className="size-9 md:size-12 shrink-0 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-neutral-0 dark:bg-neutral-904 text-secondary-300 text-xl">
                      <i className="las la-user-check text-2xl"></i>
                    </span>
                    <div>
                      <p className="m-text font-medium mb-3">Guide by</p>
                      <p className="xl-text font-medium">Wade Warren</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="col-span-12 md:col-span-6 xxl:col-span-4 n20-box relative">
                <div className="flex flex-wrap justify-between items-start gap-3">
                  <div className="flex items-start gap-4 xxl:gap-6">
                    <img src={candidate.avatar} className="rounded-full w-12 lg:w-[68px]" alt="" />
                    <div>
                      <h5 className="mb-2">{candidate.name}</h5>
                      <p className="mb-4 xxl:mb-6">
                        <i className="las la-user-friends"></i> <span>{candidate.guests}</span> guests
                      </p>
                      <div className="flex gap-4">
                        <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-success-300/10 text-success-300 text-xl">
                          <i className="las la-phone-volume text-xl"></i>
                        </a>
                        <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-secondary-300/10 text-secondary-300 text-xl">
                          <i className="lab la-facebook-messenger text-xl"></i>
                        </a>
                        <a href="#" className="size-9 rounded-full border border-neutral-40 dark:border-neutral-500 f-center bg-warning-300/10 text-warning-300 text-xl">
                          <i className="las la-envelope text-xl"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  {candidate.approved ? (
                    <button className="font-semibold text-primary-300 flex items-center gap-3">
                      <i className="las la-check text-xl"></i> Approved
                    </button>
                  ) : (
                    <button onClick={() => handleApprove(candidate.id)} className="btn btn-default-outlined !py-2 !px-5">
                      Approve
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div className="col-span-12"></div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TourDetails
