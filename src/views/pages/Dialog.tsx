import BreadCrumb from '@/components/shared/BreadCrumb'
import Modal from '@/components/shared/Modal'
import { useState } from 'react'

const DialogPage = () => {
  const [dialog1, setDialog1] = useState(false)
  const [dialog2, setDialog2] = useState(false)
  const [dialog3, setDialog3] = useState(false)
  const [dialog4, setDialog4] = useState(false)
  const [dialog5, setDialog5] = useState(false)
  const [dialog6, setDialog6] = useState(false)
  const [dialog7, setDialog7] = useState(false)
  const [dialog8, setDialog8] = useState(false)
  const [mail, setMail] = useState('example@gmail.com')
  const [width, setWidth] = useState('max-w-xl')
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Dialog" items={['Components', 'Dialog']} />
      <section className="white-box">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* <!-- Simple --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Simple</h4>
            <div className="flex flex-col items-center gap-6">
              <p className="l-text font-medium">
                Selected: <span className="l-text">{mail}</span>
              </p>
              <button className="btn-primary-outlined" onClick={() => setDialog1(true)}>
                Open Simple Dialog
              </button>
              <Modal isOpen={dialog1} onClose={() => setDialog1(false)} title="Set Backup Account">
                <div className="flex flex-col gap-4 lg:gap-6">
                  <div
                    className="flex cursor-pointer items-center gap-4"
                    onClick={() => {
                      setMail('example@gmail.com')
                      setDialog1(false)
                    }}
                  >
                    <span className="btn-primary-icon">
                      <i className="las la-user text-2xl"></i>
                    </span>
                    <span className="l-text font-medium">example@gmail.com</span>
                  </div>
                  <div
                    className="flex cursor-pointer items-center gap-4"
                    onClick={() => {
                      setMail('user@gmail.com')
                      setDialog1(false)
                    }}
                  >
                    <span className="btn-primary-icon">
                      <i className="las la-user text-2xl"></i>
                    </span>
                    <span className="l-text font-medium">user@gmail.com</span>
                  </div>
                  <div
                    className="flex cursor-pointer items-center gap-4"
                    onClick={() => {
                      setMail('info@gmail.com')
                      setDialog1(false)
                    }}
                  >
                    <span className="btn-primary-icon">
                      <i className="las la-user text-2xl"></i>
                    </span>
                    <span className="l-text font-medium">info@gmail.com</span>
                  </div>
                  <div className="flex cursor-pointer items-center gap-4" onClick={() => setDialog1(false)}>
                    <span className="btn-default-icon">
                      <i className="las la-plus text-2xl"></i>
                    </span>
                    <span className="l-text font-medium">Add Account</span>
                  </div>
                </div>
              </Modal>
            </div>
          </div>

          {/* Form */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Form</h4>
            <div className="flex flex-col items-center gap-6">
              <button className="btn-primary-outlined" onClick={() => setDialog2(true)}>
                Form Dialog
              </button>
              <Modal isOpen={dialog2} onClose={() => setDialog2(false)} title="Subscribe" modalClass="max-w-3xl">
                <form>
                  <p>To subscribe to this website, please enter your email address here. We will send updates occasionally.</p>
                  <input type="text" className="my-5 w-full rounded-xl border border-neutral-30 bg-neutral-20 px-4 py-2.5 lg:px-6 lg:py-4 dark:border-neutral-500 dark:bg-neutral-903 lg:my-8" placeholder="Email Address..." required />
                  <div className="flex gap-4 lg:gap-6">
                    <button className="btn-primary" type="submit">
                      Subscribe
                    </button>
                    <button className="btn-primary-outlined" type="reset" onClick={() => setDialog2(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              </Modal>
            </div>
          </div>

          {/* Scrolling content dialog  */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Scrolling Content Dialogs</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {/* <!-- scroll paper --> */}
              <div className="flex flex-col items-center gap-6">
                <button className="btn-default-outlined" onClick={() => setDialog3(true)}>
                  scroll=paper
                </button>
                <Modal isOpen={dialog3} onClose={() => setDialog3(false)} title="Subscribe" modalClass="max-w-3xl">
                  <div className="h-[60vh] overflow-y-auto">
                    <p>
                      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque qui magni illum dolorem veritatis tenetur! Possimus fugiat eveniet hic totam commodi itaque quae eum labore inventore nostrum, minus error deserunt odit ex repellat consequatur reiciendis corrupti. Corrupti reprehenderit minus ipsa in facilis, mollitia ex temporibus cupiditate doloremque, officia rem animi nobis
                      asperiores earum adipisci? Omnis aspernatur iusto quaerat tenetur itaque quo iste nihil, error nesciunt, facere natus minima ab perferendis quis, reiciendis dolor repellendus sit commodi nulla. Impedit nihil commodi praesentium corporis accusantium autem mollitia velit dicta eligendi porro. Iusto praesentium sit atque repudiandae quos qui repellat eos nobis reiciendis omnis
                      quisquam, aspernatur deleniti, odio blanditiis repellendus eveniet id laborum aperiam maxime velit a voluptatem dolore esse! Autem corporis deleniti eius. Illum, itaque veniam provident voluptatibus voluptatem aperiam, ipsum minus earum, nesciunt rem suscipit. Ipsam illum perspiciatis dolorem, a dicta sit suscipit iste accusantium reiciendis veniam voluptatem placeat nesciunt
                      molestiae, velit nemo, unde necessitatibus dolor. Sed voluptate repellendus repudiandae dolore odio? Commodi placeat corporis cumque pariatur hic assumenda veritatis, quidem provident alias nam. Ad cupiditate vitae assumenda ipsa temporibus suscipit libero adipisci commodi, tempora itaque? Vel voluptate sint nemo. Vel deleniti voluptatum delectus aperiam numquam quibusdam
                      iure nobis repudiandae, expedita ratione quaerat facere reprehenderit eaque quae aspernatur animi obcaecati sunt. Adipisci, molestias veritatis assumenda quisquam, quas, praesentium doloremque blanditiis odio repellendus minima impedit modi temporibus eveniet perspiciatis laboriosam dolore quam quae odit nam enim sint. Accusamus neque fugit earum nemo beatae est et iusto eos,
                      necessitatibus dignissimos! Nihil aperiam numquam inventore neque voluptatem ad deserunt rem exercitationem iste sit ullam nisi repellat quaerat in consectetur corporis doloribus, asperiores modi. Veniam, blanditiis cupiditate tempora unde perferendis officiis laudantium reiciendis, suscipit quis cumque ipsa, magnam nobis harum alias consectetur reprehenderit error eius ullam
                      provident quod minus! Ipsam porro repellendus blanditiis qui earum adipisci. Esse totam pariatur ab amet quaerat, sit perspiciatis itaque asperiores enim laborum, non temporibus iste ipsum expedita, consequuntur id nam dolores maxime corrupti ex vitae quis eius sint. Ipsum blanditiis culpa illo debitis harum et fugiat velit beatae. Molestiae assumenda incidunt, perferendis ex
                      dolorem perspiciatis nihil, similique mollitia alias eos ratione veniam. Totam officiis harum at architecto, nesciunt nobis perferendis excepturi nihil nam labore, officia, expedita consequuntur laborum neque aspernatur tempora aliquid? Accusantium quaerat suscipit laborum delectus hic nisi repellendus alias fugit dolore incidunt maiores ullam id aut esse, ipsum quidem nobis
                      molestias totam? Facilis hic at dolorum, tempora ut reiciendis exercitationem iure nobis magnam non natus expedita quo, voluptatem eum. Facere, necessitatibus debitis. Quod, minus reprehenderit quibusdam quaerat provident odit asperiores ducimus optio eius dolores veniam explicabo impedit corporis sit quo enim aut eaque, dignissimos qui. Quae facere tenetur sed, distinctio
                      officiis exercitationem assumenda eveniet vitae natus suscipit repellendus quibusdam corporis eos, dolorem voluptatem nulla facilis eaque voluptatibus. Iusto doloribus beatae qui earum cum tempora illo similique quaerat provident totam asperiores quisquam modi sint culpa vero praesentium est dolorem dolore assumenda neque atque, possimus vitae amet. Voluptatibus fugit nulla
                      nobis suscipit omnis non expedita explicabo corporis sapiente natus?
                    </p>
                  </div>

                  <div className="flex gap-4 pt-6 lg:gap-6 lg:pt-8">
                    <button className="btn-primary">Subscribe</button>
                    <button className="btn-primary-outlined" onClick={() => setDialog3(false)}>
                      Cancel
                    </button>
                  </div>
                </Modal>
              </div>

              {/* scroll body  */}
              <div className="flex flex-col items-center gap-6">
                <button className="btn-default-outlined" onClick={() => setDialog4(true)}>
                  scroll=body
                </button>
                <Modal isOpen={dialog4} onClose={() => setDialog4(false)} title="Subscribe" modalClass="max-w-3xl" overlayClass="py-10">
                  <div>
                    <p className="text-justify">
                      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque qui magni illum dolorem veritatis tenetur! Possimus fugiat eveniet hic totam commodi itaque quae eum labore inventore nostrum, minus error deserunt odit ex repellat consequatur reiciendis corrupti. Corrupti reprehenderit minus ipsa in facilis, mollitia ex temporibus cupiditate doloremque, officia rem animi nobis
                      asperiores earum adipisci? Omnis aspernatur iusto quaerat tenetur itaque quo iste nihil, error nesciunt, facere natus minima ab perferendis quis, reiciendis dolor repellendus sit commodi nulla. Impedit nihil commodi praesentium corporis accusantium autem mollitia velit dicta eligendi porro. Iusto praesentium sit atque repudiandae quos qui repellat eos nobis reiciendis omnis
                      quisquam, aspernatur deleniti, odio blanditiis repellendus eveniet id laborum aperiam maxime velit a voluptatem dolore esse! Autem corporis deleniti eius. Illum, itaque veniam provident voluptatibus voluptatem aperiam, ipsum minus earum, nesciunt rem suscipit. Ipsam illum perspiciatis dolorem, a dicta sit suscipit iste accusantium reiciendis veniam voluptatem placeat nesciunt
                      molestiae, velit nemo, unde necessitatibus dolor. Sed voluptate repellendus repudiandae dolore odio? Commodi placeat corporis cumque pariatur hic assumenda veritatis, quidem provident alias nam. Ad cupiditate vitae assumenda ipsa temporibus suscipit libero adipisci commodi, tempora itaque? Vel voluptate sint nemo. Vel deleniti voluptatum delectus aperiam numquam quibusdam
                      iure nobis repudiandae, expedita ratione quaerat facere reprehenderit eaque quae aspernatur animi obcaecati sunt. Adipisci, molestias veritatis assumenda quisquam, quas, praesentium doloremque blanditiis odio repellendus minima impedit modi temporibus eveniet perspiciatis laboriosam dolore quam quae odit nam enim sint. Accusamus neque fugit earum nemo beatae est et iusto eos,
                      necessitatibus dignissimos! Nihil aperiam numquam inventore neque voluptatem ad deserunt rem exercitationem iste sit ullam nisi repellat quaerat in consectetur corporis doloribus, asperiores modi. Veniam, blanditiis cupiditate tempora unde perferendis officiis laudantium reiciendis, suscipit quis cumque ipsa, magnam nobis harum alias consectetur reprehenderit error eius ullam
                      provident quod minus! Ipsam porro repellendus blanditiis qui earum adipisci. Esse totam pariatur ab amet quaerat, sit perspiciatis itaque asperiores enim laborum, non temporibus iste ipsum expedita, consequuntur id nam dolores maxime corrupti ex vitae quis eius sint. Ipsum blanditiis culpa illo debitis harum et fugiat velit beatae. Molestiae assumenda incidunt, perferendis ex
                      dolorem perspiciatis nihil, similique mollitia alias eos ratione veniam. Totam officiis harum at architecto, nesciunt nobis perferendis excepturi nihil nam labore, officia, expedita consequuntur laborum neque aspernatur tempora aliquid? Accusantium quaerat suscipit laborum delectus hic nisi repellendus alias fugit dolore incidunt maiores ullam id aut esse, ipsum quidem nobis
                      molestias totam? Facilis hic at dolorum, tempora ut reiciendis exercitationem iure nobis magnam non natus expedita quo, voluptatem eum. Facere, necessitatibus debitis. Quod, minus reprehenderit quibusdam quaerat provident odit asperiores ducimus optio eius dolores veniam explicabo impedit corporis sit quo enim aut eaque, dignissimos qui. Quae facere tenetur sed, distinctio
                      officiis exercitationem assumenda eveniet vitae natus suscipit repellendus quibusdam corporis eos, dolorem voluptatem nulla facilis eaque voluptatibus. Iusto doloribus beatae qui earum cum tempora illo similique quaerat provident totam asperiores quisquam modi sint culpa vero praesentium est dolorem dolore assumenda neque atque, possimus vitae amet. Voluptatibus fugit nulla
                      nobis suscipit omnis non expedita explicabo corporis sapiente natus? officiis laudantium reiciendis, suscipit quis cumque ipsa, magnam nobis harum alias consectetur reprehenderit error eius ullam provident quod minus! Ipsam porro repellendus blanditiis qui earum adipisci. Esse totam pariatur ab amet quaerat, sit perspiciatis itaque asperiores enim laborum, non temporibus iste
                      ipsum expedita, consequuntur id nam dolores maxime corrupti ex vitae quis eius sint. Ipsum blanditiis culpa illo debitis harum et fugiat velit beatae. Molestiae assumenda incidunt, perferendis ex dolorem perspiciatis nihil, similique mollitia alias eos ratione veniam. Totam officiis harum at architecto, nesciunt nobis perferendis excepturi nihil nam labore, officia, expedita
                      consequuntur laborum neque aspernatur tempora aliquid? Accusantium quaerat suscipit laborum delectus hic nisi repellendus alias fugit dolore incidunt maiores ullam id aut esse, ipsum quidem nobis molestias totam? Facilis hic at dolorum, tempora ut reiciendis exercitationem iure nobis magnam non natus expedita quo, voluptatem eum. Facere, necessitatibus debitis. Quod, minus
                      reprehenderit quibusdam quaerat provident odit asperiores ducimus optio eius dolores veniam explicabo impedit corporis sit quo enim aut eaque, dignissimos qui. Quae facere tenetur sed, distinctio officiis exercitationem assumenda eveniet vitae natus suscipit repellendus quibusdam corporis eos, dolorem voluptatem nulla facilis eaque voluptatibus. Iusto doloribus beatae qui
                      earum cum tempora illo similique quaerat provident totam asperiores quisquam modi sint culpa vero praesentium est dolorem dolore assumenda neque atque, possimus vitae amet. Voluptatibus fugit nulla nobis suscipit omnis non expedita explicabo corporis sapiente natus?
                    </p>
                  </div>
                  <div className="flex gap-4 pt-6">
                    <button className="btn-primary">Subscribe</button>
                    <button className="btn-primary-outlined" onClick={() => setDialog4(false)}>
                      Cancel
                    </button>
                  </div>
                </Modal>
              </div>
            </div>
          </div>

          {/* <!-- alerts --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Alerts</h4>
            <div className="flex flex-col items-center gap-6">
              <button className="btn-secondary-outlined" onClick={() => setDialog5(true)}>
                Open alert Dialog
              </button>
              <Modal isOpen={dialog5} onClose={() => setDialog5(false)} title="Use envato location service?" modalClass="max-w-3xl">
                <p className="m-text">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum</p>
                <div className="flex gap-4 pt-6 lg:gap-6 lg:pt-8">
                  <button className="btn-primary" onClick={() => setDialog5(false)}>
                    Agree
                  </button>
                  <button className="btn-primary-outlined" onClick={() => setDialog5(false)}>
                    Disagree
                  </button>
                </div>
              </Modal>
            </div>
          </div>

          {/* full screen dialog   */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Full Screen</h4>
            <div className="flex flex-col items-center gap-6">
              <button className="btn-warning-outlined" onClick={() => setDialog6(true)}>
                Open Fullscreen Dialog
              </button>
              <Modal isOpen={dialog6} onClose={() => setDialog6(false)} modalClass="h-screen w-screen max-w-full m-0 rounded-0" title="Subscribe?">
                <p className="m-text">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum</p>
                <div className="flex gap-4 pt-6 lg:gap-6 lg:pt-8">
                  <button className="btn-primary" onClick={() => setDialog6(false)}>
                    Agree
                  </button>
                  <button className="btn-primary-outlined" onClick={() => setDialog6(false)}>
                    Disagree
                  </button>
                </div>
              </Modal>
            </div>
          </div>

          {/* <!-- Transitions --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Transitions</h4>
            <div className="flex flex-col items-center gap-6">
              <button className="btn-info-outlined" onClick={() => setDialog7(true)}>
                Transitions Dialog
              </button>
              <Modal isOpen={dialog7} onClose={() => setDialog7(false)} title="Use envato location service?" modalClass="max-w-3xl">
                <p className="m-text">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum</p>
                <div className="flex gap-4 pt-6 lg:gap-6 lg:pt-8">
                  <button className="btn-primary" onClick={() => setDialog1(false)}>
                    Agree
                  </button>
                  <button className="btn-primary-outlined" onClick={() => setDialog1(false)}>
                    Disagree
                  </button>
                </div>
              </Modal>
            </div>
          </div>

          {/* full screen dialog   */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Max Width Dialog</h4>
            <div className="flex flex-col items-center gap-6">
              <button className="btn-error-outlined" onClick={() => setDialog8(true)}>
                Max Width Dialog
              </button>
              <Modal isOpen={dialog8} onClose={() => setDialog8(false)} modalClass={width} title="Optional Sizes">
                <p className="m-text pb-6 lg:pb-8">You can set my maximum width and whether to adapt or not.</p>
                <div className="flex flex-col">
                  <select name="sort" onChange={(e) => setWidth(e.target.value)} className="nc-select nice-select full appearance-none">
                    <option value="max-w-sm">xs</option>
                    <option value="max-w-lg">sm</option>
                    <option value="max-w-xl" defaultValue={'max-w-xl'}>
                      md
                    </option>
                    <option value="max-w-3xl">lg</option>
                    <option value="max-w-5xl">xl</option>
                  </select>
                  {/* <div className="mt-6 flex items-center gap-4">
                      <div className="flex items-center justify-center">
                        <label htmlFor="google" className="flex cursor-pointer items-center">
                          <div className="relative">
                            <input type="checkbox" id="google" className="custom-checkbox sr-only" defaultChecked />
                            <div className="bg block h-8 w-14 rounded-full"></div>
                            <div className="dot absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition"></div>
                          </div>
                          <span className="ltr:pl-3 rtl:pr-3">Full width</span>
                        </label>
                      </div>
                    </div> */}
                </div>
                <div className="flex gap-4 pt-6 lg:gap-6 lg:pt-8">
                  <button className="btn-primary" onClick={() => setDialog8(false)}>
                    Agree
                  </button>
                  <button className="btn-primary-outlined" onClick={() => setDialog8(false)}>
                    Disagree
                  </button>
                </div>
              </Modal>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DialogPage
