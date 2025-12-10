import React, { useState } from 'react'

interface Chat {
  id: number
  type: string
  name: string
  desc: string
  time: string
  active: boolean
  avatar: string
}

const Chat: React.FC = () => {
  const [activeChat, setActiveChat] = useState(1)
  const [info, setInfo] = useState(false)
  const [contacts, setContacts] = useState(false)
  const [chats, setChats] = useState<Chat[]>([
    { id: 1, type: 'inbox', name: 'Albert Flores', desc: 'Paperless opt-in email...', time: '6 m ago', active: true, avatar: '/images/avatar/avatar-1.png' },
    { id: 2, type: 'inbox', name: 'Ryan Ortiz', desc: 'Paperless opt-in sent...', time: '12 m ago', active: false, avatar: '/images/avatar/avatar-2.png' },
    { id: 3, type: 'inbox', name: 'Jessica Hayes', desc: 'Paperless opt-in email sent...', time: '30 m ago', active: true, avatar: '/images/avatar/avatar-3.png' },
    { id: 4, type: 'sent', name: 'Matthew Thompson', desc: 'Paperless email sent...', time: '1 h ago', active: false, avatar: '/images/avatar/avatar-4.png' },
    { id: 5, type: 'sent', name: 'Sarah Wilson', desc: 'Paperless opt-in sent...', time: '2 h ago', active: true, avatar: '/images/avatar/avatar-5.png' },
    { id: 6, type: 'spam', name: 'Christopher Nolan', desc: 'Paperless opt-in email sent...', time: 'Yesterday', active: true, avatar: '/images/avatar/avatar-6.png' },
    { id: 7, type: 'spam', name: 'Sarah Taylor', desc: 'Opt-in email sent...', time: '2 d ago', active: false, avatar: '/images/avatar/avatar-7.png' },
    { id: 8, type: 'important', name: 'Anna Smith', desc: 'Paperless email sent...', time: '3 d ago', active: true, avatar: '/images/avatar/avatar-8.png' },
    { id: 9, type: 'starred', name: 'Loren Booth', desc: 'Paperless email sent...', time: '3 d ago', active: true, avatar: '/images/avatar/avatar-3.png' },
    { id: 10, type: 'promotion', name: 'Noa Nolan', desc: 'Paperless email sent...', time: '3 d ago', active: false, avatar: '/images/avatar/avatar-8.png' },
    { id: 11, type: 'forum', name: 'Dianne Russel', desc: 'Paperless email sent...', time: '3 d ago', active: true, avatar: '/images/avatar/avatar-1.png' },
    { id: 12, type: 'forum', name: 'John Hopkins', desc: 'Paperless email sent...', time: '3 d ago', active: false, avatar: '/images/avatar/avatar-2.png' },
    { id: 13, type: 'inbox', name: 'Marvin Macckinney', desc: 'Paperless email sent...', time: '3 d ago', active: false, avatar: '/images/avatar/avatar-3.png' },
    { id: 14, type: 'inbox', name: 'Albert Flores', desc: 'Paperless email sent...', time: '3 d ago', active: true, avatar: '/images/avatar/avatar-4.png' },
    { id: 15, type: 'inbox', name: 'Taylor Otwel', desc: 'Paperless email sent...', time: '3 d ago', active: false, avatar: '/images/avatar/avatar-5.png' }
  ])

  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Chat</h4>
      <div className="n20-box !p-2 xxl:!p-6">
        <div className="bg-neutral-0 dark:bg-neutral-904 rounded-xl border border-neutral-30 dark:border-neutral-500 flex">
          <div
            className={`max-lg:fixed max-lg:ltr:left-0 top-0 max-lg:h-full max-lg:z-50 lg:ltr:border-r lg:rtl:border-l border-dashed border-neutral-30 dark:border-neutral-500 w-[270px] xxl:w-[300px] 4xl:w-[420px] bg-neutral-0 dark:bg-neutral-904 duration-300 ltr:rounded-l-xl rtl:rounded-r-xl ${contacts ? 'translate-x-0' : 'max-lg:ltr:-translate-x-full max-lg:z-50 max-lg:rtl:translate-x-full'}`}
          >
            <div className="bb-dashed-n30">
              <div className="px-4 pt-4 lg:pt-6 xxl:px-6 xxl:pt-8">
                <div className="flex justify-between items-center mb-5 xxl:mb-8">
                  <div className="relative">
                    <img src="/images/avatar/avatar-big-4.png" width="48" height="48" className="rounded-full" alt="" />
                    <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-2 right-0"></span>
                  </div>
                  <div className="flex gap-4">
                    <button className="size-10 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 text-2xl f-center">
                      <i className="las la-angle-left"></i>
                    </button>
                    <button className="size-10 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 text-2xl f-center">
                      <i className="las la-user-plus"></i>
                    </button>
                  </div>
                </div>
                <div className="rounded-full flex items-center gap-2 border border-neutral-30 dark:border-neutral-500 py-1.5 xxl:py-2.5 px-4 xxl:px-6">
                  <i className="las la-search text-xl"></i>
                  <input type="text" className="w-full bg-transparent" placeholder="Search..." />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 px-4 pb-4 xxl:px-6 xxl:pb-6 max-h-[670px] overflow-y-auto custom-scrollbar-hovered">
              {chats.map(({ id, name, desc, time, active, avatar }) => (
                <div key={id} onClick={() => setActiveChat(id)} className={`flex justify-between items-start cursor-pointer py-2 xxl:py-3 px-4 rounded-xl hover:bg-primary-300/10 duration-300 ${activeChat === id ? 'bg-primary-300/10' : ''}`}>
                  <div className="flex gap-2 items-center">
                    <img src={avatar} width="40" alt="" />
                    <div>
                      <p className="m-text font-medium mb-1 max-one-line">{name}</p>
                      <p className="text-neutral-100 text-xs max-one-line">{desc}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="mb-3 text-xs text-neutral-100 max-one-line">{time}</span>
                    {active && <span className="size-2 rounded-full bg-success-300 block"></span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 xxl:pt-8 flex-1">
            <div className="px-4 xxl:px-6 flex flex-wrap justify-between gap-4 items-center pb-4 xxl:pb-6 border-b border-dashed border-neutral-30 dark:border-neutral-500">
              <div className="flex gap-3 items-center">
                <div className="relative">
                  <img src="/images/avatar/avatar-5.png" width="40" height="40" className="rounded-full" alt="" />
                  <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-1 right-0"></span>
                </div>
                <div>
                  <p className="m-text font-medium mb-1 max-one-line">Eleanor Pena</p>
                  <p className="text-neutral-100 text-xs max-one-line">Online</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <button className="size-10 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 text-2xl f-center">
                  <i className="las la-phone"></i>
                </button>
                <button className="size-10 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 text-2xl f-center">
                  <i className="las la-video"></i>
                </button>
                <button className="size-10 rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 text-2xl f-center">
                  <i className="las la-ellipsis-v"></i>
                </button>
              </div>
            </div>
            <div className="flex relative">
              <div className="lg:ltr:border-r lg:rtl:border-l border-dashed border-neutral-30 dark:border-neutral-500 flex-1 relative">
                <button onClick={() => setInfo(!info)} className="rounded-l-full z-[3] lg:hidden py-2 px-1.5 bg-primary-300 text-neutral-0 absolute right-0 top-5">
                  <i className="las la-angle-right text-xl"></i>
                </button>
                <button onClick={() => setContacts(!contacts)} className="rounded-r-full z-[3] lg:hidden py-2 px-1.5 bg-primary-300 text-neutral-0 absolute left-0 top-5">
                  <i className="las la-user-friends text-xl"></i>
                </button>
                <div className="max-h-[700px] overflow-y-auto custom-scrollbar-hovered px-3 md:px-4 xxl:px-6 pt-3">
                  <div className="max-w-[328px] flex gap-3 items-start group">
                    <div className="relative shrink-0">
                      <img src="/images/avatar/avatar-big-4.png" width="32" height="32" className="rounded-full shrink-0" alt="" />
                      <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-2 right-0"></span>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-100 mb-3">Eleanor, 9 hours ago</p>
                      <div className="px-5 py-3 rounded-xl bg-neutral-20 dark:bg-neutral-903 mb-3">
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
                  <div className="flex gap-3 items-start justify-end group">
                    <div className="max-w-[328px]">
                      <p className="text-xs text-neutral-100 mb-3">8 hours ago</p>
                      <div className="px-5 py-3 rounded-xl bg-primary-300/10 mb-3">
                        <p className="s-text">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                      </div>
                      <div className="flex items-center justify-end gap-1 opacity-0 duration-300 group-hover:opacity-100">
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
                      <p className="text-xs text-neutral-100 mb-3">Eleanor, 6 hours ago</p>
                      <div className="px-5 py-3 rounded-xl bg-neutral-20 dark:bg-neutral-903 mb-3">
                        <p className="s-text">When an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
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
                  <div className="flex gap-3 items-start justify-end group">
                    <div className="max-w-[328px]">
                      <p className="text-xs text-neutral-100 mb-3">8 hours ago</p>
                      <div className="px-5 py-3 rounded-xl bg-primary-300/10 mb-3">
                        <p className="s-text">It has survived not only five centuries,</p>
                      </div>
                      <div className="flex items-center justify-end gap-1 opacity-0 duration-300 group-hover:opacity-100">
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
                  <div className="flex gap-3 items-start justify-end group">
                    <div className="max-w-[328px]">
                      <p className="text-xs text-neutral-100 mb-3">8 hours ago</p>
                      <div className="px-5 py-3 rounded-xl bg-primary-300/10 mb-3">
                        <p className="mb-4 s-text">Thanks a lot...</p>
                        <p className="s-text">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                      </div>
                      <div className="flex items-center justify-end gap-1 opacity-0 duration-300 group-hover:opacity-100">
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
                <div className="flex justify-between items-center gap-3 xl:gap-4 px-3 md:px-4 xxl:px-6 pt-2">
                  <div className="flex gap-1.5 xxl:gap-4">
                    <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-6 xxl:size-10 border border-neutral-40 dark:border-neutral-500 f-center">
                      <i className="las la-smile text-lg lg:text-xl"></i>
                    </button>
                    <button className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-6 xxl:size-10 border border-neutral-40 dark:border-neutral-500 f-center">
                      <i className="las la-camera text-lg lg:text-xl"></i>
                    </button>
                  </div>
                  <input type="text" placeholder="Enter message..." className="w-full bg-neutral-0 dark:bg-neutral-904 flex-1 rounded-full py-2 px-3 border border-neutral-30 dark:border-neutral-500" />
                  <button className="px-4 py-2 rounded-3xl bg-primary-300 text-neutral-0 flex items-center gap-2">
                    Send <i className="las la-paper-plane"></i>
                  </button>
                </div>
              </div>

              <div
                className={`inset-0 fixed bg-neutral-903/20 z-40 ${info || contacts ? 'block' : 'hidden'}`}
                onClick={() => {
                  setInfo(false)
                  setContacts(false)
                }}
              ></div>

              <div className={`max-lg:w-[300px] duration-300 w-[250px] xxxl:w-[300px] max-lg:z-50 max-lg:fixed max-lg:h-full max-lg:ltr:right-0 max-lg:rtl:left-0 top-0 bg-neutral-0 dark:bg-neutral-904 ${info ? 'translate-x-0' : 'max-lg:ltr:translate-x-full max-lg:z-50 max-lg:rtl:-translate-x-full'}`}>
                <div className="p-8 xl:p-10 flex flex-col items-center text-center">
                  <div className="relative shrink-0 mb-6">
                    <img src="/images/avatar/avatar-big-4.png" width="80" height="80" className="rounded-full shrink-0" alt="" />
                    <span className="block size-2 border border-neutral-0 dark:border-neutral-904 rounded-full bg-primary-300 absolute bottom-2 right-0"></span>
                  </div>
                  <h5 className="mb-2">Eleanor Pena</h5>
                  <p className="s-text text-neutral-500 dark:text-neutral-30">UX/UI Designer</p>
                </div>
                <div>
                  <div className="px-4 xxl:px-6 py-3 flex justify-between items-center bg-neutral-20 dark:bg-neutral-903">
                    <p className="l-text font-medium">Information</p>
                    <button className="size-8 rounded-full f-center hover:bg-neutral-40 duration-300 dark:bg-neutral-600">
                      <i className="las la-angle-down text-xl"></i>
                    </button>
                  </div>
                  <div>
                    <div className="p-4 xxl:p-6 space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="size-10 shrink-0 flex justify-center bg-success-300/10 items-center rounded-lg border border-success-300 text-success-300">
                          <i className="las la-phone-volume text-2xl"></i>
                        </span>
                        <p className="s-text">
                          (702) 555-0122, <br />
                          (217) 555-0113
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="size-10 shrink-0 flex justify-center bg-secondary-300/10 items-center rounded-lg border border-secondary-300 text-secondary-300">
                          <i className="las la-envelope-open-text text-2xl"></i>
                        </span>
                        <p className="s-text">tim@example.com</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="size-10 shrink-0 flex justify-center bg-warning-300/10 items-center rounded-lg border border-warning-300 text-warning-300">
                          <i className="las la-map-marker-alt text-2xl"></i>
                        </span>
                        <p className="s-text">4140 Parker Rd. Allentown, New Mexico 31134</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="px-4 xxl:px-6 py-3 flex justify-between items-center bg-neutral-20 dark:bg-neutral-903">
                    <p className="l-text font-medium">Attachments</p>
                    <button className="size-8 rounded-full f-center hover:bg-neutral-40 duration-300 dark:bg-neutral-600">
                      <i className="las la-angle-down text-xl"></i>
                    </button>
                  </div>
                  <div>
                    <div className="p-4 xxl:p-6 space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="size-10 shrink-0 flex justify-center bg-success-300/10 items-center rounded-lg border border-success-300 text-success-300">
                          <i className="las la-file-image text-2xl"></i>
                        </span>
                        <div>
                          <p className="m-text font-medium mb-1">Product-photo.jpg</p>
                          <p className="text-xs">03 Mar 2024 9:29 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="size-10 shrink-0 flex justify-center bg-secondary-300/10 items-center rounded-lg border border-secondary-300 text-secondary-300">
                          <i className="las la-file-video text-2xl"></i>
                        </span>
                        <div>
                          <p className="m-text font-medium mb-1">Bake-cake.mp4</p>
                          <p className="text-xs">03 Mar 2024 9:29 AM</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="size-10 shrink-0 flex justify-center bg-warning-300/10 items-center rounded-lg border border-warning-300 text-warning-300">
                          <i className="las la-file-pdf text-2xl"></i>
                        </span>
                        <div>
                          <p className="m-text font-medium mb-1">Financial-analysis.pdf</p>
                          <p className="text-xs">03 Mar 2024 9:29 AM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat
