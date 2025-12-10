import { Link } from 'react-router-dom'

const FourZeroFour = () => {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-x-hidden bg-neutral-20 dark:bg-neutral-903 text-neutral-700 dark:text-neutral-20 py-12 xl:py-14">
      <div className="h-full absolute inset-0 overflow-hidden">
        <div className="absolute -top-8 -left-8 lg:-top-32 lg:-left-40 size-40 lg:size-[440px] rounded-full bg-secondary-300 opacity-[0.4] blur-[250px]"></div>
        <div className="absolute -top-8 -right-8 lg:-top-32 lg:-right-40 size-40 lg:size-[440px] rounded-full bg-error-300 opacity-[0.4] blur-[250px]"></div>
        <div className="absolute -right-8 -bottom-8 lg:-right-40 lg:-bottom-28 size-40 lg:size-[440px] rounded-full bg-info-300 opacity-[0.4] blur-[250px]"></div>
        <div className="absolute -left-8 -bottom-8 lg:-left-40 lg:-bottom-28 size-40 lg:size-[440px] rounded-full bg-warning-300 opacity-[0.4] blur-[250px]"></div>
      </div>

      <div className="container">
        <div className="relative z-10">
          <div className="flex justify-center mb-10 xl:mb-[60px]">
            <img src="/images/404.png" alt="" />
          </div>
          <div className="text-center max-w-3xl mx-auto bb-dashed-n40 xl:pb-8 xl:mb-8">
            <h2 className="mb-4 xl:mb-6">Sorry, Page Not Found!</h2>
            <p className="max-w-md mx-auto">Sorry, we couldn't find the page you're looking for. Perhaps you've mistyped the URL? Be sure to check your spelling.</p>
          </div>
          <div className="flex justify-center">
            <Link to="/" className="btn-primary">
              <i className="las la-arrow-left text-xl"></i>Back To Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default FourZeroFour
