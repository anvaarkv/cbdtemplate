import React from 'react'
// Define types
interface SidebarSubItem {
  id: number
  title: string
  link: string
}

interface SidebarItem {
  id: number
  title: string
  link?: string
  icon?: React.ReactNode
  submenus?: SidebarSubItem[]
}

interface SidebarSection {
  title: string
  items: SidebarItem[]
}
export const sidebarData: SidebarSection[] = [
  {
    title: 'Overview',
    items: [
      {
        id: 1,
        title: 'Crypto',
        link: '/',
        icon: 'lab la-bitcoin'
      },
      {
        id: 2,
        title: 'NFT',
        link: '/nft',
        icon: 'las la-cube'
      },
      {
        id: 3,
        title: 'Music',
        link: '/music',
        icon: 'las la-music'
      },
      {
        id: 4,
        title: 'Analytics',
        link: '/analytics',
        icon: 'las la-chart-bar'
      },
      {
        id: 5,
        title: 'E-commerce',
        link: '/e-commerce',
        icon: 'las la-shopping-bag'
      },
      {
        id: 6,

        title: 'Banking',
        link: '/banking',
        icon: 'las la-piggy-bank'
      },
      {
        id: 7,
        title: 'App',
        link: '/app',

        icon: 'lab la-app-store'
      },
      {
        id: 8,
        title: 'Booking',
        link: '/booking',
        icon: 'las la-plane-departure'
      },
      {
        id: 9,
        title: 'File',
        link: '/file',
        icon: 'las la-file'
      }
    ]
  },
  {
    title: 'Operations',
    items: [
      {
        id: 10,
        title: 'User',
        icon: 'las la-user-alt',

        submenus: [
          {
            id: 10.1,
            title: 'Profile',
            link: '/user-profile'
          },
          {
            id: 10.2,
            title: 'Cards',
            link: '/user-cards'
          },
          {
            id: 10.3,
            title: 'List',
            link: '/user-list'
          },
          {
            id: 10.4,
            title: 'Create',
            link: '/create-user'
          },
          {
            id: 10.5,
            title: 'Edit',
            link: '/edit-user'
          },
          {
            id: 10.6,
            title: 'Account',
            link: '/user-account'
          }
        ]
      },
      {
        id: 11,
        title: 'Store',
        icon: 'las la-shopping-basket',

        submenus: [
          {
            id: 11.1,
            title: 'Grid',
            link: '/shop'
          },
          {
            id: 11.2,
            title: 'List',
            link: '/product-list'
          },
          {
            id: 11.3,
            title: 'Details',
            link: '/product-details'
          },
          {
            id: 11.4,

            title: 'Create',

            link: '/create-product'
          },
          {
            id: 11.5,
            title: 'Edit',
            link: '/edit-product'
          },
          {
            id: 11.6,
            title: 'Manage Review',
            link: '/manage-review'
          },
          {
            id: 11.7,
            title: 'Referrals',
            link: '/referrals'
          },
          {
            id: 11.8,
            title: 'Checkout',
            link: '/checkout'
          },
          {
            id: 11.9,
            title: 'Checkout Success',
            link: '/checkout-success'
          }
        ]
      },
      {
        id: 12,
        title: 'Order',
        icon: 'las la-shopping-cart',

        submenus: [
          {
            id: 12.1,
            title: 'List',
            link: '/order-list'
          },
          {
            id: 12.2,
            title: 'Details',
            link: '/order-details'
          }
        ]
      },
      {
        id: 13,
        title: 'Invoice',
        icon: 'las la-file-invoice',
        submenus: [
          {
            id: 13.1,
            title: 'List',
            link: '/invoice-list'
          },
          {
            id: 13.2,
            title: 'Details',
            link: '/invoice-details'
          },
          {
            id: 13.3,
            title: 'Create',
            link: '/create-invoice'
          },
          {
            id: 13.4,
            title: 'Edit',
            link: '/edit-invoice'
          }
        ]
      },
      {
        id: 14,
        title: 'File Manager',
        link: '/file-manager',
        icon: 'las la-file'
      },
      {
        id: 15,
        title: 'Mail',
        link: '/mail',
        icon: 'las la-envelope-open-text'
      },
      {
        id: 16,
        title: 'Chat',
        link: '/chat',
        icon: 'lab la-facebook-messenger'
      },
      {
        id: 17,
        title: 'Calendar',
        link: '/calendar',
        icon: 'las la-calendar'
      },
      {
        id: 18,
        title: 'Kanban',
        link: '/kanban',
        icon: 'las la-table'
      }
    ]
  },
  {
    title: 'Pages',
    items: [
      {
        id: 19,
        title: 'Blog',
        icon: 'las la-newspaper',

        submenus: [
          {
            id: 19.1,
            title: 'Grid',
            link: '/blogs'
          },
          {
            id: 19.2,
            title: 'List',
            link: '/blog-list'
          },
          {
            id: 19.3,
            title: 'Details',
            link: '/blog-details'
          },
          {
            id: 19.4,
            title: 'Create',
            link: '/create-blog'
          },
          {
            id: 19.5,
            title: 'Edit',
            link: '/edit-blog'
          }
        ]
      },
      {
        id: 20,
        title: 'Job',
        icon: 'las la-briefcase',
        submenus: [
          {
            id: 20.1,
            title: 'List',
            link: '/job-list'
          },
          {
            id: 20.2,
            title: 'Details',
            link: '/job-details'
          },
          {
            id: 20.3,
            title: 'Create',
            link: '/create-job'
          },
          {
            id: 20.4,
            title: 'Edit',
            link: '/edit-job'
          }
        ]
      },
      {
        id: 21,
        title: 'Tour',
        icon: 'las la-map-marked-alt',
        submenus: [
          {
            id: 21.1,
            title: 'List',
            link: '/tour-list'
          },
          {
            id: 21.2,
            title: 'Details',
            link: '/tour-details'
          },
          {
            id: 21.3,
            title: 'Create',
            link: '/create-tour'
          },
          {
            id: 21.4,
            title: 'Edit',
            link: '/edit-tour'
          }
        ]
      },
      {
        id: 22,
        title: 'Pages',
        icon: 'las la-book-open',

        submenus: [
          {
            id: 22.1,
            title: 'About Us',
            link: '/about-us'
          },
          {
            id: 22.2,
            title: 'Contact Us',
            link: '/contact-us'
          },
          {
            id: 22.3,
            title: 'FAQs',
            link: '/faqs'
          },
          {
            id: 22.4,
            title: 'Pricing plan',
            link: '/pricing-plan'
          },
          {
            id: 22.5,
            title: 'Payment',
            link: '/payment'
          },
          {
            id: 22.6,
            title: 'Maintenance',
            link: '/maintenance'
          },
          {
            id: 22.7,
            title: 'Coming Soon',
            link: '/coming-soon'
          }
        ]
      },
      {
        id: 23,
        title: 'Auth',
        icon: 'las la-user-lock',

        submenus: [
          {
            id: 23.01,
            title: 'Login One',
            link: '/login'
          },
          {
            id: 23.2,
            title: 'Login Two',
            link: '/login-modern'
          },
          {
            id: 23.3,
            title: 'Signup One',
            link: '/sign-up'
          },
          {
            id: 23.4,
            title: 'Signup Two',
            link: '/sign-up-modern'
          },
          {
            id: 23.5,
            title: 'Forgot Password One',
            link: '/forgot-password'
          },
          {
            id: 23.6,
            title: 'Forgot Password Two',
            link: '/forgot-password-modern'
          },
          {
            id: 23.7,
            title: 'Verify Email One',
            link: '/verify-email'
          },
          {
            id: 23.8,
            title: 'Verify Email Two',
            link: '/verify-email-modern'
          },
          {
            id: 23.9,
            title: 'New Password',
            link: '/new-password'
          },
          {
            id: 23.1,
            title: 'New Password Modern',
            link: '/new-password-modern'
          }
        ]
      },
      {
        id: 24,
        title: 'Error',
        icon: 'las la-exclamation-circle',
        submenus: [
          {
            id: 24.1,
            title: 'Error 403',
            link: '/403'
          },
          {
            id: 24.2,
            title: 'Error 404',
            link: '/404'
          },
          {
            id: 24.3,
            title: 'Erro 500',
            link: '/500'
          }
        ]
      }
    ]
  },
  {
    title: 'Elements',
    items: [
      {
        id: 25,
        title: 'Elements',
        icon: 'las la-puzzle-piece',
        submenus: [
          {
            id: 25.01,
            title: 'Alert',
            link: '/alert'
          },
          {
            id: 25.02,
            title: 'Accordion',
            link: '/accordion'
          },
          {
            id: 25.03,
            title: 'Avatar',
            link: '/avatar'
          },
          {
            id: 25.4,
            title: 'Badge',
            link: '/badge'
          },
          {
            id: 25.5,
            title: 'BreadCrumbs',
            link: '/breadcrumbs'
          },
          {
            id: 25.6,
            title: 'Buttons',
            link: '/buttons'
          },
          {
            id: 25.7,
            title: 'Chip',
            link: '/chip'
          },
          {
            id: 25.8,
            title: 'Copy to clipboard',
            link: '/copy-to-clipboard'
          },
          {
            id: 25.9,
            title: 'Image',
            link: '/image'
          },
          {
            id: 25.1,
            title: 'Label',
            link: '/label'
          },
          {
            id: 25.11,
            title: 'List',
            link: '/list'
          },
          {
            id: 25.12,
            title: 'Modal',
            link: '/dialog'
          },
          {
            id: 25.13,
            title: 'Menu',
            link: '/menu'
          },
          {
            id: 25.14,
            title: 'Mega Menu',
            link: '/mega-menu'
          },
          {
            id: 25.15,
            title: 'Navigation Bar',
            link: '/navigation-bar'
          },
          {
            id: 25.16,
            title: 'Organization Chart',
            link: '/organization-chart'
          },
          {
            id: 25.17,
            title: 'Pagination',
            link: '/pagination'
          },
          {
            id: 25.18,
            title: 'Popover',
            link: '/popover'
          },
          {
            id: 25.19,
            title: 'Progress',
            link: '/progress'
          },
          {
            id: 25.2,
            title: 'Rating',
            link: '/rating'
          },
          {
            id: 25.21,
            title: 'Stepper',
            link: '/stepper'
          },
          {
            id: 25.22,
            title: 'Tabs',
            link: '/tabs'
          },
          {
            id: 25.23,
            title: 'Timeline',
            link: '/timeline'
          },
          {
            id: 25.24,
            title: 'Transfer List',
            link: '/transfer-list'
          },
          {
            id: 25.25,
            title: 'Scroll',
            link: '/scroll'
          },
          {
            id: 25.26,
            title: 'Scroll Progress',
            link: '/scroll-progress'
          },
          {
            id: 25.27,
            title: 'Text Max Line',
            link: '/text-max-line'
          }
        ]
      },
      {
        id: 26,
        title: 'Forms',
        icon: 'lab la-wpforms',
        submenus: [
          {
            id: 26.1,
            title: 'Autocomplete',
            link: '/autocomplete'
          },
          {
            id: 26.2,
            title: 'Checkbox',
            link: '/checkbox'
          },
          {
            id: 26.3,
            title: 'Date Picker',
            link: '/pickers'
          },
          {
            id: 26.4,
            title: 'Radio Button',
            link: '/radio-button'
          },
          {
            id: 26.5,
            title: 'Switch',
            link: '/switch'
          },
          {
            id: 26.6,
            title: 'Input',
            link: '/input'
          }
        ]
      },
      {
        id: 27,
        title: 'Plugins',
        icon: 'las la-plug',
        submenus: [
          {
            id: 27.1,
            title: 'Carousel',
            link: '/carousel'
          },
          {
            id: 27.2,
            title: 'Editor',
            link: '/editor'
          },
          {
            id: 27.3,
            title: 'Form Validation',
            link: '/form-validation'
          },
          {
            id: 27.4,
            title: 'Lightbox',
            link: '/lightbox'
          },
          {
            id: 27.5,
            title: 'Slider',
            link: '/slider'
          },
          {
            id: 27.6,
            title: 'Tooltip',
            link: '/tooltip'
          },
          {
            id: 27.7,
            title: 'Toast',
            link: '/snackbar'
          },
          {
            id: 27.8,
            title: 'Upload',
            link: '/upload'
          },
          {
            id: 27.9,
            title: 'Walk Tour',
            link: '/walktour'
          }
        ]
      },
      {
        id: 28,
        title: 'Tables',
        icon: 'las la-table',
        submenus: [
          {
            id: 28.1,
            title: 'Basic Table',
            link: '/table'
          },
          {
            id: 12.2,
            title: 'Data Table',
            link: '/data-grid'
          }
        ]
      },
      {
        id: 29,
        title: 'Others',
        icon: 'las la-shapes',
        submenus: [
          {
            id: 29.1,
            title: 'Colors',
            link: '/colors'
          },
          {
            id: 29.2,
            title: 'Typography  ',
            link: '/typography'
          },
          {
            id: 29.3,
            title: 'Shadows',
            link: '/shadows'
          },
          {
            id: 29.4,
            title: 'Grid',
            link: '/grid'
          }
        ]
      },
      {
        id: 30,
        title: 'Icons',
        link: '/icons',
        icon: 'las la-icons'
      },
      {
        id: 31,
        title: 'Charts',
        link: '/charts',
        icon: 'las la-chart-pie'
      },
      {
        id: 32,
        title: 'Maps',
        link: '/maps',
        icon: 'las la-map'
      }
    ]
  },
  {
    title: 'Role & Permissions',
    items: [
      {
        id: 33,
        title: 'Roles',
        link: '/roles',
        icon: 'las la-cog'
      },
      {
        id: 34,
        title: 'Permissions',
        link: '/permissions',
        icon: 'las la-user-check'
      }
    ]
  },
  {
    title: 'Documentation',
    items: [
      {
        id: 35,
        title: 'Getting Started',
        link: '/getting-started',
        icon: 'las la-book'
      },
      {
        id: 36,
        title: 'Customization',
        icon: 'las la-cog',
        submenus: [
          {
            id: 36.1,
            title: 'Configuration',
            link: '/configuration'
          },
          {
            id: 36.2,
            title: 'Dark Mode',
            link: '/dark-mode'
          },
          {
            id: 36.3,
            title: 'Color',
            link: '/color'
          },
          {
            id: 36.4,
            title: 'Styling',
            link: '/styling'
          },
          {
            id: 36.5,
            title: 'Plugins',
            link: '/plugins'
          }
        ]
      },
      {
        id: 37,
        title: 'Layout',
        link: '/layout',
        icon: 'las la-columns'
      },
      {
        id: 38,
        title: 'Changelog',
        link: '/changelog',
        icon: 'las la-history'
      }
    ]
  }
]
