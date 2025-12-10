import { Link } from 'react-router-dom'

const Maintenance = () => {
  return (
    <section className="text-neutral-700 dark:text-neutral-20 bg-neutral-0 dark:bg-neutral-904 py-14 lg:py-28 relative">
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-10 lg:mb-[60px] relative z-[3]">
          <h2 className="mb-3 lg:mb-6 leading-tight">Website currently under maintenance</h2>
          <p>We are currently working hard on this page!</p>
        </div>
        <div className="flex flex-col gap-7 xl:gap-10 items-center">
          <img src="/images/maintenance.png" alt="maintenance mode" />
          <Link to={'/'} className="btn-primary">
            Go To Home
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Maintenance
