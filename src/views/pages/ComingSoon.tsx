import { useEffect, useState } from 'react'

const ComingSoon = () => {
  const [totalSeconds, setTotalSeconds] = useState(252288000) // 1 hour
  const [months, setMonths] = useState(0)
  const [days, setDays] = useState(0)
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [intervalId, setIntervalId] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      if (totalSeconds > 0) {
        setTotalSeconds((prevTotalSeconds: number) => prevTotalSeconds - 1)
      } else {
        clearInterval(intervalId)
        alert('Countdown finished!')
      }
    }, 1000)
    setIntervalId(0)

    return () => clearInterval(interval)
  }, [totalSeconds, intervalId])

  useEffect(() => {
    calculateTimeUnits()
  }, [totalSeconds])

  const calculateTimeUnits = () => {
    const months = Math.floor(totalSeconds / (3600 * 24 * 30))
    const days = Math.floor((totalSeconds % (3600 * 24 * 30)) / (3600 * 24))
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = Math.floor(totalSeconds % 60)

    setMonths(months)
    setDays(days)
    setHours(hours)
    setMinutes(minutes)
    setSeconds(seconds)
  }
  return (
    <div className="relative py-14 lg:py-24 bg-neutral-20 dark:bg-neutral-903 min-h-screen text-neutral-700 dark:text-neutral-20">
      {/* <!-- banner --> */}
      <div className="size-32 md:size-44 xl:size-[574px] rounded-full opacity-[0.2] blur-[80px] md:blur-[100px] xl:blur-[300px] bg-error-300 absolute bottom-0 left-0"></div>
      <div className="size-32 md:size-44 xl:size-[574px] rounded-full opacity-[0.15] blur-[80px] md:blur-[100px] xl:blur-[300px] bg-error-300 absolute top-0 right-0"></div>

      {/* <!-- Coming Soon --> */}
      <div className="container text-center ">
        <h2 className="mb-4 lg:mb-6">Coming Soon!</h2>
        <p className="m-text mb-10 lg:mb-14">We are currently working hard on this page!</p>
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-10 xxl:gap-14">
          <div className="col-span-6 md:col-span-3">
            <div className="rounded-xl border-4 border-primary-200 relative after:absolute after:h-1/2 after:w-full after:bg-primary-50 after:bottom-0 after:left-0">
              <h2 className="text-primary-300 font-semibold relative z-[2] text-3xl md:text-5xl lg:text-7xl xl:text-[140px] leading-tight py-8 lg:py-12">{days}</h2>
            </div>
            <h2 className="mt-7 lg:mt-10">Days</h2>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="rounded-xl border-4 border-primary-200 relative after:absolute after:h-1/2 after:w-full after:bg-primary-50 after:bottom-0 after:left-0">
              <h2 className="text-primary-300 font-semibold relative z-[2] text-3xl md:text-5xl lg:text-7xl xl:text-[140px] leading-tight py-8 lg:py-12">{hours}</h2>
            </div>
            <h2 className="mt-7 lg:mt-10">Hours</h2>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="rounded-xl border-4 border-primary-200 relative after:absolute after:h-1/2 after:w-full after:bg-primary-50 after:bottom-0 after:left-0">
              <h2 className="text-primary-300 font-semibold relative z-[2] text-3xl md:text-5xl lg:text-7xl xl:text-[140px] leading-tight py-8 lg:py-12">{minutes}</h2>
            </div>
            <h2 className="mt-7 lg:mt-10">Minutes</h2>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="rounded-xl border-4 border-primary-200 relative after:absolute after:h-1/2 after:w-full after:bg-primary-50 after:bottom-0 after:left-0">
              <h2 className="text-primary-300 font-semibold relative z-[2] text-3xl md:text-5xl lg:text-7xl xl:text-[140px] leading-tight py-8 lg:py-12">{seconds}</h2>
            </div>
            <h2 className="mt-7 lg:mt-10">Seconds</h2>
          </div>
        </div>
        <form className="mt-10 xl:mt-14 max-w-[636px] mb-6 lg:mb-8 mx-auto rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-2 flex">
          <input type="text" className="px-6 py-3 w-full bg-transparent" placeholder="Enter Your Email..." />
          <button className="btn-primary shrink-0">Notify Me</button>
        </form>
        <ul className="flex justify-center gap-4 pb-6">
          <li>
            <a className="size-9 lg:size-12 flex items-center justify-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
              <i className="lab la-facebook-f"></i>
            </a>
          </li>
          <li>
            <a className="size-9 lg:size-12 flex items-center justify-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
              <i className="lab la-twitter"></i>
            </a>
          </li>
          <li>
            <a className="size-9 lg:size-12 flex items-center justify-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
              <i className="lab la-instagram"></i>
            </a>
          </li>
          <li>
            <a className="size-9 lg:size-12 flex items-center justify-center text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
              <i className="lab la-pinterest"></i>
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default ComingSoon
