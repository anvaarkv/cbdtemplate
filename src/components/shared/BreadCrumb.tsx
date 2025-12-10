import React from 'react'
import { Link } from 'react-router-dom'

const BreadCrumb = ({ items, title }: { items: string[]; title: string }) => {
  return (
    <div className="white-box xxxl:p-6 col-span-12">
      <div className="n20-box xxxl:p-6 relative ltr:bg-right rtl:bg-left bg-no-repeat max-[650px]:!bg-none bg-contain" style={{ backgroundImage: 'url(/images/breadcrumb-el-1.png)' }}>
        <h2 className="mb-3 xxxl:mb-5">{title}</h2>
        <ul className="flex flex-wrap gap-2 items-center">
          <li>
            <Link className="flex items-center gap-2" to="/">
              <i className="las text-lg xl:text-xl xxl:text-2xl la-home shrink-0"></i> <span>Home</span>
            </Link>
          </li>
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <li className="text-sm text-neutral-100">•</li>
              <li>
                <a className={`flex items-center gap-2 ${index === items.length - 1 ? 'text-primary-300' : ''}`} href="#">
                  <i className="las text-lg xl:text-xl xxl:text-2xl la-layer-group shrink-0"></i> <span>{item}</span>
                </a>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default BreadCrumb
