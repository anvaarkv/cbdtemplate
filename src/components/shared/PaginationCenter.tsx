import { cn } from '@/utils/cn'
import { useState } from 'react'
type ButtonProps = {
  activeButtonClass?: string
  buttonClass?: string
  nextPrevBtns?: boolean
}
const PaginationCenter = ({ activeButtonClass, buttonClass, nextPrevBtns = true }: ButtonProps) => {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 10

  const getPageNumbers = () => {
    let pagination = [],
      i = 1

    while (i <= totalPages) {
      if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
        pagination.push(i)
        i++
      } else {
        pagination.push('...')
        i = i < currentPage ? currentPage - 1 : totalPages
      }
    }
    return pagination
  }

  const changePage = (page: any) => {
    if (page === '...') return
    setCurrentPage(page)
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {nextPrevBtns && (
        <button disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)} className={cn('btn-default-icon-outlined rounded-full dark:border-neutral-100 text-sm lg:text-base size-10 select-none hover:bg-neutral-900 hover:text-neutral-0 disabled:cursor-not-allowed disabled:opacity-30', buttonClass)}>
          <i className="las la-angle-left text-xl"></i>
        </button>
      )}

      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => changePage(page)}
          className={cn(
            'flex text-sm lg:text-base size-10 select-none items-center justify-center hover:bg-neutral-900 hover:text-neutral-0 rounded-full border border-neutral-900 dark:border-neutral-100 font-semibold duration-300',
            page === currentPage && 'border-neutral-900 dark:border-neutral-900 bg-neutral-900 text-neutral-0',
            page === '...' && 'cursor-default',
            buttonClass,
            page === currentPage && activeButtonClass
          )}
        >
          {page}
        </button>
      ))}
      {nextPrevBtns && (
        <button disabled={currentPage === totalPages} onClick={() => changePage(currentPage + 1)} className={cn('btn-default-icon-outlined rounded-full hover:text-neutral-0 dark:border-neutral-100 text-sm lg:text-base size-10 select-none hover:bg-neutral-900 hover:text-neutral-0 disabled:cursor-not-allowed disabled:opacity-30', buttonClass)}>
          <i className="las la-angle-right text-xl"></i>
        </button>
      )}
    </div>
  )
}

export default PaginationCenter
