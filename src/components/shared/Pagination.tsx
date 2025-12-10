import React, { useState } from 'react'

const Pagination: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const totalPages: number = 10

  const getPageNumbers = (): (number | string)[] => {
    let pagination: (number | string)[] = []
    let i = 1

    while (i <= totalPages) {
      if (i <= (currentPage > 3 ? 1 : 4) || i >= totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pagination.push(i)
        i++
      } else {
        pagination.push('...')
        i = i < currentPage ? currentPage - 1 : totalPages
      }
    }
    return pagination
  }

  const showEllipsis = (page: number | string): boolean => {
    return page !== '...'
  }

  const changePage = (page: number | string): void => {
    if (page === '...') return
    setCurrentPage(page as number)
  }

  const goToLastPage = (): void => {
    setCurrentPage(totalPages)
  }

  return (
    <div className="col-span-12 flex flex-wrap items-center justify-center gap-4 pt-4 sm:justify-between lg:pt-6">
      <p>Showing 1 to 10 of 18 entries</p>

      <ul className="flex flex-wrap items-center gap-2 md:gap-3 md:font-semibold">
        <li>
          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-primary-300 text-primary-300 duration-300 hover:bg-primary-300 hover:text-neutral-0 md:h-10 md:w-10 rtl:rotate-180" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1}>
            <i className="las la-angle-left text-lg"></i>
          </button>
        </li>
        {getPageNumbers().map((page, index) => (
          <li key={index}>
            <button className={`flex h-8 w-8 items-center justify-center rounded-full border border-primary-300 ${page === currentPage ? 'bg-primary-300 text-neutral-0' : 'text-primary-300'} duration-300 hover:bg-primary-300 hover:text-neutral-0 md:h-10 md:w-10`} onClick={() => changePage(page)} disabled={page === '...'}>
              {page}
            </button>
          </li>
        ))}
        <li>
          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-primary-300 text-primary-300 duration-300 hover:bg-primary-300 hover:text-neutral-0 md:h-10 md:w-10 rtl:rotate-180" onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages}>
            <i className="las la-angle-right text-lg"></i>
          </button>
        </li>
      </ul>
    </div>
  )
}

export default Pagination
