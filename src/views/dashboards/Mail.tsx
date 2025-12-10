import BreadCrumb from '@/components/shared/BreadCrumb'
import React, { useEffect, useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

interface Chat {
  id: number
  to: string[]
  type: string
  name: string
  messageTitle: string
  desc: string
  time: string
  active: boolean
  avatar: string
  attachments?: string[]
}
const chatList: Chat[] = [
  {
    id: 1,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'inbox',
    name: 'Albert Flores',
    messageTitle: 'Welcome to our new project',
    desc: 'Hi team, Im excited to kick off our new project. We have a lot of work ahead, but Im confident we can deliver an outstanding result. Please review the attached project brief and let me know if you have any questions.',
    time: '6 m ago',
    active: true,
    avatar: '/images/avatar/avatar-1.png',
    attachments: ['/images/story/story-1.png', '/images/story/story-5.png', '/images/story/story-3.png']
  },
  {
    id: 2,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'inbox',
    name: 'Ryan Ortiz',
    messageTitle: 'Invitation to team building event',
    desc: 'Hello everyone, Im pleased to invite you to our upcoming team building event next Friday. This is a great opportunity for us to bond, have some fun, and get to know each other better. Please RSVP by the end of the week.',
    time: '12 m ago',
    active: false,
    avatar: '/images/avatar/avatar-2.png'
  },
  {
    id: 3,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'inbox',
    name: 'Jessica Hayes',
    messageTitle: 'Weekly progress report',
    desc: "Heres the weekly progress report for your review. Please note the issues we've encountered and the proposed solutions. Let me know if you have any feedback or concerns.",
    time: '30 m ago',
    active: true,
    avatar: '/images/avatar/avatar-3.png',
    attachments: ['/images/story/story-2.png', '/images/story/story-3.png']
  },
  {
    id: 4,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'sent',
    name: 'Matthew Thompson',
    messageTitle: 'New client proposal',
    desc: "I've attached the proposal for our potential new client. Please review it carefully and provide any comments or suggestions before our meeting with them next week.",
    time: '1 h ago',
    active: false,
    avatar: '/images/avatar/avatar-4.png'
  },
  {
    id: 5,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'sent',
    name: 'Sarah Wilson',
    messageTitle: 'Reminder: Annual performance reviews',
    desc: 'Just a friendly reminder that annual performance reviews are coming up next month. Please start preparing your self-evaluations and goals for the upcoming year.',
    time: '2 h ago',
    active: true,
    avatar: '/images/avatar/avatar-5.png'
  },
  {
    id: 6,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'spam',
    name: 'Christopher Nolan',
    messageTitle: 'Earn money from home!',
    desc: 'Attention! Exciting opportunity to make money from the comfort of your own home. No experience necessary. Click here to learn more.',
    time: 'Yesterday',
    active: true,
    avatar: '/images/avatar/avatar-6.png',
    attachments: ['/images/story/story-1.png', '/images/story/story-2.png', '/images/story/story-3.png']
  },
  {
    id: 7,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'spam',
    name: 'Sarah Taylor',
    messageTitle: 'Lose weight fast!',
    desc: 'Discover the secret to losing weight quickly and easily with our revolutionary new product. Order now and get a special discount!',
    time: '2 d ago',
    active: false,
    avatar: '/images/avatar/avatar-7.png'
  },
  {
    id: 8,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'important',
    name: 'Anna Smith',
    messageTitle: 'Urgent: Server maintenance',
    desc: 'This is an important notice regarding scheduled server maintenance this weekend. Please review the attached document for details on expected downtime and impact on our services.',
    time: '3 d ago',
    active: true,
    avatar: '/images/avatar/avatar-8.png',
    attachments: ['/images/story/story-1.png', '/images/story/story-2.png']
  },
  {
    id: 9,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'starred',
    name: 'Loren Booth',
    messageTitle: 'Upcoming conference',
    desc: "I wanted to share details about an upcoming industry conference that could be beneficial for our team to attend. Please let me know if you're interested in attending, and we can arrange registration and travel accommodations.",
    time: '3 d ago',
    active: true,
    avatar: '/images/avatar/avatar-3.png'
  },
  {
    id: 10,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'promotion',
    name: 'Noa Nolan',
    messageTitle: 'Limited-time offer!',
    desc: "Don't miss out on our limited-time offer! Get 50% off on all products for this week only. Hurry, this offer won't last long!",
    time: '3 d ago',
    active: false,
    avatar: '/images/avatar/avatar-8.png'
  },
  {
    id: 11,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'forum',
    name: 'Dianne Russel',
    messageTitle: 'New software update',
    desc: "There's a new software update available that addresses several critical security vulnerabilities. Please ensure you update your systems as soon as possible.",
    time: '3 d ago',
    active: true,
    avatar: '/images/avatar/avatar-1.png',
    attachments: ['/images/story/story-1.png', '/images/story/story-2.png', '/images/story/story-3.png']
  },
  {
    id: 12,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'forum',
    name: 'John Hopkins',
    messageTitle: 'Best practices for data security',
    desc: 'In light of recent data breaches, I wanted to share some best practices for ensuring data security within our organization. Please review the attached guidelines and let me know if you have any questions.',
    time: '3 d ago',
    active: false,
    avatar: '/images/avatar/avatar-2.png'
  },
  {
    id: 13,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'inbox',
    name: 'Marvin Macckinney',
    messageTitle: 'New client onboarding',
    desc: 'We have a new client starting with us next week. Please review the attached onboarding documents and be prepared to assist with their integration process.',
    time: '3 d ago',
    active: false,
    avatar: '/images/avatar/avatar-3.png',
    attachments: ['/images/story/story-1.png', '/images/story/story-3.png']
  },
  {
    id: 14,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'inbox',
    name: 'Albert Flores',
    messageTitle: 'Meeting agenda',
    desc: 'Please find attached the agenda for our upcoming team meeting. We have several important topics to discuss, including the Q2 sales forecast and the new marketing campaign. Please review the materials and come prepared with your updates and questions.',
    time: '3 d ago',
    active: true,
    avatar: '/images/avatar/avatar-4.png'
  },
  {
    id: 15,
    to: ['example@mail.com', 'hello@yahoo.net'],
    type: 'inbox',
    name: 'Taylor Otwel',
    messageTitle: 'Office relocation update',
    desc: "I wanted to provide an update on our upcoming office relocation. The move is scheduled for next month, and we've secured a new space that better suits our growing needs. Please review the attached relocation plan and let me know if you have any questions or concerns.",
    time: '3 d ago',
    active: false,
    avatar: '/images/avatar/avatar-5.png'
  }
]
const types = [
  {
    id: 1,
    name: 'all',
    icon: 'las la-envelope',
    badge: 9
  },
  {
    id: 2,
    name: 'inbox',
    icon: 'las la-inbox'
  },
  {
    id: 3,
    name: 'sent',
    icon: 'las la-paper-plane',
    badge: 2
  },
  {
    id: 4,
    name: 'draft',
    icon: 'las la-envelope-open',
    badge: 1
  },
  {
    id: 5,
    name: 'trash',
    icon: 'las la-trash'
  },
  {
    id: 6,
    name: 'spam',
    icon: 'las la-info-circle',
    badge: 3
  },
  {
    id: 7,
    name: 'important',
    icon: 'las la-map-signs'
  },
  {
    id: 8,
    name: 'starred',
    icon: 'lar la-star',
    badge: 1
  },
  {
    id: 9,
    name: 'social',
    icon: 'las la-share-square',
    badge: 1
  },
  {
    id: 10,
    name: 'promotion',
    icon: 'las la-bullhorn',
    badge: 1
  },
  {
    id: 11,
    name: 'forum',
    icon: 'las la-comments'
  }
]
const Mail: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [mail, setMail] = useState<boolean>(false)
  const [contact, setContact] = useState<boolean>(false)
  const [newEmail, setNewEmail] = useState<boolean>(false)
  const [activeChat, setActiveChat] = useState<Chat | null>(null)
  const [chats, setChats] = useState<Chat[]>(chatList)
  const [filteredChats, setFilteredChats] = useState<Chat[]>([])

  useEffect(() => {
    setFilteredChats(chats)
  }, [])

  const filterChat = (type: string) => {
    if (type === 'all') {
      setFilteredChats(chats)
    } else {
      setFilteredChats(chats.filter((chat) => chat.type === type))
    }
    setActiveChat(filteredChats[0])
    console.log(filteredChats)
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Mail" items={['Pages', 'Mail']} />
      <div className="white-box !p-2 xl:!p-3 xxl:!p-6">
        <h4 className="bb-dashed-n30">Mail</h4>

        <div className="n20-box flex max-lg:flex-col gap-4 xxl:gap-6 !p-2 xl:!p-3 xxl:!p-6 relative">
          <div>
            <div className="flex gap-4 xxl:hidden mb-4">
              <button className="lg:hidden" onClick={() => setMail(!mail)}>
                <i className="las la-envelope text-xl"></i>
              </button>
              <button onClick={() => setContact(!contact)}>
                <i className="las la-comment text-xl"></i>
              </button>
              <div className="rounded-full flex items-center gap-2 border border-neutral-40 dark:border-neutral-500 py-1 xxl:py-2 px-2.5 xxl:px-4">
                <i className="las la-search text-xl"></i>
                <input type="text" className="w-full bg-transparent" placeholder="Search..." />
              </div>
            </div>
            <div className={`white-box !p-3 xxl:!p-6 max-lg:z-[13] duration-300 max-lg:absolute left-0 top-16 w-[220px] lg:w-[300px] xl:p-6 ${mail ? 'translate-x-0' : 'max-lg:-translate-x-[150%]'}`}>
              <div className="bb-dashed-n30">
                <button onClick={() => setNewEmail(true)} className="btn-primary xl:py-2.5 w-full h6">
                  <i className="las la-pen"></i> Compose
                </button>
              </div>
              <div className="flex flex-col gap-3 xxl:gap-5">
                {types.map((tab) => (
                  <div
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.name)
                      filterChat(tab.name)
                    }}
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <button className={`flex items-center gap-3 m-text capitalize font-medium ${activeTab === tab.name ? 'text-primary-300' : ''}`}>
                      <i className={`las la-${tab.icon} text-2xl`}></i>
                      {tab.name}
                    </button>
                    {tab.badge && <span className="size-5 rounded-full bg-primary-300 text-neutral-0 text-xs f-center">{tab.badge}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={`white-box !p-3 xxl:!p-6 max-xxl:z-[13] duration-300 max-xxl:absolute left-0 top-16 w-[290px] xxl:w-[340px] xl:p-6 h-[740px] overflow-y-auto custom-scrollbar ${contact ? 'translate-x-0 visible' : 'max-xxl:-translate-x-[220%] max-xxl:invisible'}`}>
            {filteredChats.length > 0 ? (
              <>
                <div className="bb-dashed-n30">
                  <div className="rounded-full flex items-center gap-2 border border-neutral-30 dark:border-neutral-500 py-1.5 xxl:py-2.5 px-4 xxl:px-6">
                    <i className="las la-search text-xl"></i>
                    <input type="text" className="w-full bg-transparent" placeholder="Search..." />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {filteredChats.map((chat) => (
                    <div key={chat.id} onClick={() => setActiveChat(chat)} className={`flex justify-between items-start cursor-pointer py-2 px-4 rounded-xl hover:bg-primary-300/10 duration-300 ${activeChat?.id === chat.id ? '!bg-primary-300/10' : ''}`}>
                      <div className="flex gap-2 items-center">
                        <img src={chat.avatar} width="40" alt="" />
                        <div>
                          <p className="m-text font-medium mb-1 max-one-line">{chat.name}</p>
                          <p className="text-neutral-100 text-xs max-one-line">{chat.desc}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="mb-3 text-xs text-neutral-100 max-one-line">{chat.time}</span>
                        {chat.active && <span className="size-2 rounded-full bg-success-300 block"></span>}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col h-full items-center justify-center">
                <div className="text-center flex flex-col items-center">
                  <img src="/images/empty-folder.png" className="mb-6 xl:mb-8" alt="" />
                  <h4 className="text-neutral-100 mb-4">
                    Nothing in <span className="h4">{activeTab}</span>
                  </h4>
                  <p className="text-neutral-100 m-text">This folder is empty</p>
                </div>
              </div>
            )}
          </div>

          <div className="white-box !p-3 xxl:!p-6 w-full flex-1 xl:p-6">
            {activeChat ? (
              <div className="flex flex-col gap-10 h-full">
                <div className="flex-1">
                  <div className="bb-dashed-n30 flex items-center justify-end gap-4">
                    <i className="las la-star text-2xl text-warning-300"></i>
                    <i className="las la-map-signs text-2xl"></i>
                    <i className="las la-archive text-2xl"></i>
                    <i className="las la-envelope text-2xl"></i>
                  </div>
                  <div className="bb-dashed-n30 flex justify-between items-start flex-wrap">
                    <h6>
                      Re: <span className="h6">{activeChat?.messageTitle}</span>
                    </h6>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex gap-4">
                        <button>
                          <i className="las la-arrow-left text-xl"></i>
                        </button>
                        <button>
                          <i className="las la-share-square text-xl"></i>
                        </button>
                        <button>
                          <i className="las la-arrow-right text-xl"></i>
                        </button>
                      </div>
                      <p className="text-xs">13 Mar 2024 1:32 PM</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-3 mb-6 items-start">
                      <img src={activeChat?.avatar} width="40" className="rounded-full" alt="" />
                      <div>
                        <p className="m-text font-medium mb-1">
                          13 Mar 2024 1:32 PM <span className="text-xs text-neutral-100">&gt;demo@yahoo.com&gt;</span>
                        </p>
                        <p className="text-neutral-100 text-xs">
                          To:
                          {activeChat?.to.map((mail, index) => <span key={index}>{mail}</span>)}
                        </p>
                      </div>
                    </div>
                    {activeChat?.attachments && (
                      <div className="my-5 n20-box xl:p-5">
                        <div className="flex justify-between gap-4 flex-wrap items-center">
                          <button className="flex items-center gap-3">
                            <i className="las la-link"></i>
                            <span>{activeChat.attachments.length} attachments</span>
                            <i className="las la-angle-down duration-300"></i>
                          </button>
                          <button className="flex items-center gap-2 h6">
                            <i className="las la-download text-lg"></i> Download
                          </button>
                        </div>
                        <div className="flex gap-3 mt-4">
                          {activeChat.attachments.map((img, index) => (
                            <img key={index} src={img} className="rounded-md size-12 lg:size-14 object-center object-cover" alt="" />
                          ))}
                        </div>
                      </div>
                    )}
                    <p className="s-text">{activeChat?.desc}</p>
                  </div>
                </div>
                <div>
                  <ReactQuill theme="snow" />
                  <div className="flex justify-between items-center flex-wrap gap-5 mt-6">
                    <div className="flex gap-1.5 xxl:gap-4">
                      {['smile', 'camera', 'image', 'video', 'google-drive'].map((icon, index) => (
                        <button key={index} className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-6 xxl:size-10 border border-neutral-40 dark:border-neutral-500 f-center">
                          <i className={`las la-${icon} text-lg lg:text-2xl`}></i>
                        </button>
                      ))}
                    </div>
                    <button className="px-4 py-2 rounded-3xl bg-primary-300 text-neutral-0 flex items-center gap-2">
                      Send <i className="las la-paper-plane text-lg"></i>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full items-center justify-center">
                <div className="text-center flex flex-col items-center">
                  <img src="/images/empty-mail.png" className="mb-6" alt="" />
                  <h3>Select a mail to start conversation</h3>
                </div>
              </div>
            )}
          </div>
        </div>
        {newEmail && (
          <div className="panel my-8 w-full max-w-[732px] shadow-lg fixed bottom-0 rtl:left-5 ltr:right-5 z-[99] overflow-hidden rounded-lg border-0 bg-neutral-0 p-3 dark:bg-neutral-904 sm:p-4 md:p-6 lg:p-8">
            <div className="mb-4 flex items-center justify-between border-b border-dashed dark:shadow-lg border-neutral-30 dark:border-neutral-500 pb-4 lg:mb-6 lg:pb-6">
              <h4>New Mail</h4>
              <i className="las la-times cursor-pointer text-xl" onClick={() => setNewEmail(false)}></i>
            </div>
            <form className="flex flex-col gap-4 xxl:gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  To
                </label>
                <input type="email" placeholder="Enter Email..." className="w-full bg-transparent py-3 lg:py-4" />
              </div>
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Subject
                </label>
                <input type="text" placeholder="Subject" className="w-full bg-transparent py-3 lg:py-4" />
              </div>
              <ReactQuill theme="snow" />
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  {['las la-smile', 'las la-camera', 'las la-image', 'las la-video', 'lab la-google-drive'].map((icon, index) => (
                    <button key={index} className="bg-neutral-20 rounded-full dark:bg-neutral-903 size-6 xxl:size-10 border border-neutral-40 dark:border-neutral-500 f-center">
                      <i className={icon}></i>
                    </button>
                  ))}
                </div>
                <button className="btn-primary">
                  Send <i className="las la-paper-plane text-lg"></i>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

export default Mail
