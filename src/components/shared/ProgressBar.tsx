import { useEffect, useRef, useState } from 'react' // ... existing imports ...

type ProgressBarProps = {
  title: string
  value: string
  bgColor: string
  width: string
}

const ProgressBar = ({ title, value, bgColor, width }: ProgressBarProps) => {
  const [isVisible, setIsVisible] = useState(false)
  const [hasAppliedWidth, setHasAppliedWidth] = useState(false) // New state to track width application
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAppliedWidth) {
          // Check if visible and width not applied
          setIsVisible(true)
          setHasAppliedWidth(true) // Set width applied to true
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the component is visible
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [hasAppliedWidth]) // Dependency on hasAppliedWidth

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-4">
        <p className="m-text font-medium">{title}</p>
        <span>{value}</span>
      </div>
      <div className="h-1.5 w-full rounded-xl bg-secondary-300/10">
        <div className={`h-1.5 duration-[2s] rounded-xl ${bgColor} ${isVisible && hasAppliedWidth ? width : 'w-0'}`}></div> {/* Apply width only if hasAppliedWidth is true */}
      </div>
    </div>
  )
}

export default ProgressBar
