import BreadCrumb from '@/components/shared/BreadCrumb'
import CountrySelectMulti from '@/components/shared/CountrySelectMulti'
import CustomSelect from '@/components/shared/CustomSelect'
import PhotoUpload from '@/components/upload/PhotoUpload'
import { useState } from 'react'
import ReactQuill from 'react-quill'
const tourDesc = `<h2>Description</h2>
<p>
  Embark on an unforgettable journey through <strong>The Swiss Alps</strong>, where breathtaking landscapes, snow-capped mountains, and serene valleys await. Discover charming alpine villages, ride on scenic trains, and enjoy a variety of outdoor activities like skiing, snowboarding, or hiking. The Swiss Alps offer something for every traveler, from adventure enthusiasts to those seeking peaceful retreats. Our tour will take you to some of the most iconic locations, including <strong>Zermatt</strong>, <strong>Jungfrau Region</strong>, and <strong>Lake Geneva</strong>.
</p>
<p>
  Whether you're interested in exploring ancient glaciers or tasting Swiss chocolate in picturesque towns, this tour is perfect for experiencing the best of Switzerland's natural beauty.
</p>

<h3>Highlights:</h3>
<ul>
  <li><strong>Scenic Train Rides</strong>: Enjoy panoramic views on famous routes such as the Glacier Express and Bernina Express.</li>
  <li><strong>Matterhorn Mountain</strong>: Explore the base of this iconic peak, one of the most photographed mountains in the world.</li>
  <li><strong>Adventure Sports</strong>: Engage in skiing, snowboarding, or mountaineering in world-renowned alpine resorts.</li>
  <li><strong>UNESCO World Heritage Sites</strong>: Discover the natural beauty of the Aletsch Glacier and other UNESCO-listed areas.</li>
  <li><strong>Swiss Villages</strong>: Visit charming villages like Grindelwald and Lauterbrunnen that are full of cultural heritage.</li>
  <li><strong>Luxury Accommodation</strong>: Stay in premium hotels with spectacular views of the mountains and lakes.</li>
</ul>

<h3>Services:</h3>
<ul>
  <li>✅ <strong>Professional Guide</strong></li>
  <li>✅ <strong>Hotel Accommodation</strong></li>
  <li>✅ <strong>Meals Included</strong></li>
  <li>✅ <strong>Transportation</strong></li>
  <li>✅ <strong>Ski Equipment</strong></li>
  <li>✅ <strong>Entrance Fees</strong></li>
  <li>✅ <strong>Special Activities</strong></li>
  <li>✅ <strong>Private Transfer</strong></li>
</ul>

<h3>Program:</h3>

<h4>Day 1</h4>
<p>
  Arrive in <strong>Zurich</strong> and transfer to the scenic village of <strong>Zermatt</strong>. After checking into your hotel, enjoy a leisurely afternoon exploring the village. In the evening, have dinner at a local restaurant with a view of the Matterhorn.
</p>

<h4>Day 2</h4>
<p>
  Take a cable car ride up to the <strong>Matterhorn Glacier Paradise</strong>, the highest cable car station in Europe. Spend the day skiing or exploring the glaciers. In the afternoon, return to Zermatt for a guided walking tour of the historic town center.
</p>

<h4>Day 3</h4>
<p>
  Board the <strong>Glacier Express</strong> for a scenic train ride to <strong>St. Moritz</strong>. Along the way, take in stunning views of deep gorges, picturesque valleys, and quaint villages. Upon arrival in St. Moritz, enjoy a gourmet dinner and relax at your luxury hotel.
</p>`
const EditTour = () => {
  const [value, setValue] = useState(tourDesc)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Edit Tour" items={['Tours', 'Edit']} />

      {/* Edit Tour Form */}
      <div className="white-box">
        <h4 className="bb-dashed-n30">Edit Tour</h4>
        <div className="flex flex-col gap-4 xxl:gap-6">
          <div>
            <h5 className="mb-2">Details</h5>
            <p className="s-text mb-5 xl:mb-8">Title, short description, image...</p>
            <div className="form-input mb-4 xl:mb-6">
              <input type="text" id="post_name" defaultValue={'The Grand Canyon National Park'} placeholder="Title" />
              <label htmlFor="post_name">Tour Title</label>
            </div>

            <section className="mb-4 xl:mb-6">
              <ReactQuill theme="snow" value={value} onChange={setValue} />
            </section>
            <p className="l-text font-medium mb-4">Cover Image</p>
            <PhotoUpload />
          </div>

          <div>
            <h5 className="mb-2">Properties</h5>
            <p className="s-text mb-4 xl:mb-6">Additional functions and attributes...</p>
            <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6">
              {/* <!-- Guides --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti
                  controlClassName="xl:!py-2.5 !border-neutral-30 dark:!border-neutral-500"
                  placeholder="Select Guides"
                  options={[
                    { label: 'Jon Snow', value: 'jon-snow' },
                    { label: 'Daenerys Targaryen', value: 'daenerys-targaryen' },
                    { label: 'Tyrion Lannister', value: 'tyrion-lannister' },
                    { label: 'Cersei Lannister', value: 'cersei-lannister' },
                    { label: 'Arya Stark', value: 'arya-stark' },
                    { label: 'Sansa Stark', value: 'sansa-stark' },
                    { label: 'Bran Stark', value: 'bran-stark' },
                    { label: 'Rickon Stark', value: 'rickon-stark' },
                    { label: 'Robb Stark', value: 'robb-stark' },
                    { label: 'Joffrey Baratheon', value: 'joffrey-baratheon' },
                    { label: 'Tommen Baratheon', value: 'tommen-baratheon' },
                    { label: 'Myrcella Baratheon', value: 'myrcella-baratheon' },
                    { label: 'Stannis Baratheon', value: 'stannis-baratheon' }
                  ]}
                  defaultValue={[
                    { label: 'Jon Snow', value: 'jon-snow' },
                    { label: 'Daenerys Targaryen', value: 'daenerys-targaryen' }
                  ]}
                />
              </div>

              <div className="col-span-2">
                <p className="mb-6 l-text font-medium">Available</p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="form-input col-span-2 md:col-span-1">
                    <input type="date" id="start_date" defaultValue={'2025-01-01'} placeholder="Start Date" />
                    <label htmlFor="start_date">Start Date</label>
                  </div>
                  <div className="form-input col-span-2 md:col-span-1">
                    <input type="date" id="end_date" defaultValue={'2025-02-01'} placeholder="End Date" />
                    <label htmlFor="end_date">End Date</label>
                  </div>
                </div>
              </div>

              {/* <!-- Duration --> */}
              <div className="form-input col-span-2">
                <input type="text" id="duration" defaultValue={'2 days'} placeholder="Duration" />
                <label htmlFor="duration">Duration</label>
              </div>
              {/* <!-- locations --> */}
              <div className="relative col-span-2">
                <CountrySelectMulti
                  placeholder="Select Locations"
                  defaultValue={[
                    { label: 'Switzerland', value: 'switzerland', flagUrl: 'https://flagcdn.com/ch.svg' },
                    { label: 'France', value: 'france', flagUrl: 'https://flagcdn.com/fr.svg' }
                  ]}
                  controlClassName="xl:!py-2.5 !border-neutral-30 dark:!border-neutral-500"
                />
              </div>

              {/* <!-- Select tag --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti
                  controlClassName="xl:!py-2.5 !border-neutral-30 dark:!border-neutral-500"
                  placeholder="Select Tags"
                  options={[
                    { label: 'History', value: 'history' },
                    { label: 'Culture', value: 'culture' },
                    { label: 'Adventure', value: 'adventure' },
                    { label: 'Food', value: 'food' },
                    { label: 'Nature', value: 'nature' },
                    { label: 'Art', value: 'art' },
                    { label: 'Architecture', value: 'architecture' },
                    { label: 'Shopping', value: 'shopping' },
                    { label: 'Events', value: 'events' },
                    { label: 'Sports', value: 'sports' },
                    { label: 'Beaches', value: 'beaches' },
                    { label: 'Mountains', value: 'mountains' }
                  ]}
                  defaultValue={[
                    { label: 'History', value: 'history' },
                    { label: 'Culture', value: 'culture' },
                    { label: 'Adventure', value: 'adventure' }
                  ]}
                />
              </div>

              <div className="col-span-2 relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Cost
                </label>
                <span className="text-lg font-medium text-neutral-80">$</span>
                <input type="number" defaultValue={'95.00'} placeholder="0.00" className="w-full bg-transparent py-3 lg:py-4" />
              </div>

              <div className="mt-6 lg:pt-6 border-t border-dashed border-neutral-30 dark:border-neutral-500 col-span-2">
                <p className="l-text font-medium mb-6">Services</p>
                <div className="flex sm:gap-20 gap-3 flex-col sm:flex-row">
                  <ul className="flex flex-col gap-3">
                    <li>
                      <label htmlFor="freepark" className="option">
                        <input type="checkbox" id="freepark" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Audio Guide
                      </label>
                    </li>
                    <li>
                      <label htmlFor="bonuscommission" className="option">
                        <input type="checkbox" id="bonuscommission" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Lunch
                      </label>
                    </li>
                    <li>
                      <label htmlFor="travel" className="option">
                        <input type="checkbox" id="travel" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Special Activities
                      </label>
                    </li>
                    <li>
                      <label htmlFor="device" className="option">
                        <input type="checkbox" id="device" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Gratuities
                      </label>
                    </li>
                    <li>
                      <label htmlFor="health" className="option">
                        <input type="checkbox" id="health" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Professional Guides
                      </label>
                    </li>
                    <li>
                      <label htmlFor="training" className="option">
                        <input type="checkbox" id="training" aria-checked="true" />
                        <span className="checkbox primary"></span>
                        Food and Drinks
                      </label>
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <label htmlFor="retirement" className="option">
                        <input type="checkbox" id="retirement" aria-checked="true" />
                        <span className="checkbox primary"></span>
                        Private Tour
                      </label>
                    </li>
                    <li>
                      <label htmlFor="paidoff" className="option">
                        <input type="checkbox" id="paidoff" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Entrance Fees
                      </label>
                    </li>
                    <li>
                      <label htmlFor="flexible" className="option">
                        <input type="checkbox" id="flexible" aria-checked="true" />
                        <span className="checkbox primary"></span>
                        Pickup and drop off
                      </label>
                    </li>
                    <li>
                      <label htmlFor="health-insurance" className="option">
                        <input type="checkbox" id="health-insurance" aria-checked="true" defaultChecked />
                        <span className="checkbox primary"></span>
                        Transport by air-conditioned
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
            <button className="btn-primary">Create Tour</button>
            <button className="btn-primary-outlined">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditTour
