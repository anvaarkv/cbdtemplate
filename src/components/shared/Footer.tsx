import React from 'react'
import { Link } from 'react-router-dom'

interface FooterProps {
  sidebar: boolean
  menu: 'vertical' | 'horizontal' | 'hovered'
}

const Footer: React.FC<FooterProps> = ({ sidebar, menu }) => {
  const currentYear = new Date().getFullYear()

  const getFooterClass = () => {
    if (sidebar && menu === 'vertical') {
      return 'w-full xl:ltr:ml-[280px] xl:rtl:mr-[280px] xl:w-[calc(100%-280px)]'
    } else if (sidebar && menu === 'hovered') {
      return 'w-full xl:ltr:ml-[80px] xl:w-[calc(100%-80px)] xl:rtl:mr-[80px]'
    } else {
      return 'w-full'
    }
  }

  return (
    <footer className={`footer bg-neutral-0 dark:bg-neutral-904 text-neutral-700 dark:text-neutral-20 ${getFooterClass()}`}>
      <div className={`flex flex-col items-center justify-center gap-3 px-4 py-5 lg:flex-row lg:justify-between xxl:px-8 xxl:py-6 ${menu === 'horizontal' ? 'max-w-[1704px] mx-auto' : ''}`}>
        <p className="text-sm max-md:w-full max-md:text-center">
          Copyright @ <span>{currentYear}</span>
          <Link className="text-primary-300 font-medium" to="/">
            &nbsp;Softify
          </Link>
          . All Rights Reserved
        </p>

        <ul className="flex gap-3 text-sm max-lg:w-full max-lg:justify-center lg:gap-4">
          <li>
            <a href="#" className="footer-link">
              Help Center
            </a>
          </li>
          <li>
            <a href="#" className="footer-link">
              Privacy Policy
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
