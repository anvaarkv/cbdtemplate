import React, { useRef, useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

const Story: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const clickNext = () => {
    if (containerRef.current) {
      containerRef.current.scrollLeft += 200
    }
  }

  const clickPrev = () => {
    if (containerRef.current) {
      containerRef.current.scrollLeft -= 200
    }
  }

  const stories = [
    { src: '/images/story/story-1.png', userSrc: '', userAlt: '', isAddStory: true, alt: 'Add Story' },
    { src: '/images/story/story-2.png', userSrc: '/images/users/user-sm-3.png', userAlt: 'User 3', isAddStory: false, alt: 'Story 2' },
    { src: '/images/story/story-3.png', userSrc: '/images/users/user-sm-4.png', userAlt: 'User 4', isAddStory: false, alt: 'Story 3' },
    { src: '/images/story/story-4.png', userSrc: '/images/users/user-sm-5.png', userAlt: 'User 5', isAddStory: false, alt: 'Story 4' },
    { src: '/images/story/story-5.png', userSrc: '/images/users/user-sm-6.png', userAlt: 'User 6', isAddStory: false, alt: 'Story 5' },
    { src: '/images/story/story-6.png', userSrc: '/images/users/user-sm-5.png', userAlt: 'User 5', isAddStory: false, alt: 'Story 6' },
    { src: '/images/story/story-7.png', userSrc: '/images/users/user-sm-2.png', userAlt: 'User 2', isAddStory: false, alt: 'Story 7' },
    { src: '/images/story/story-2.png', userSrc: '/images/users/user-sm-3.png', userAlt: 'User 3', isAddStory: false, alt: 'Story 2' },
    { src: '/images/story/story-3.png', userSrc: '/images/users/user-sm-4.png', userAlt: 'User 4', isAddStory: false, alt: 'Story 3' },
    { src: '/images/story/story-4.png', userSrc: '/images/users/user-sm-5.png', userAlt: 'User 5', isAddStory: false, alt: 'Story 4' },
    { src: '/images/story/story-5.png', userSrc: '/images/users/user-sm-6.png', userAlt: 'User 6', isAddStory: false, alt: 'Story 5' }
  ]

  const handleImageClick = (index: number) => {
    setCurrentIndex(index)
    setOpen(true)
  }

  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Recent Story</h4>
      <div className="relative">
        <button onClick={clickPrev} className="absolute duration-300 top-1/2 z-[3] -translate-y-1/2 left-5 size-8 xxl:size-10 rounded-full bg-neutral-900 text-neutral-0">
          <i className="las la-angle-left"></i>
        </button>
        <button onClick={clickNext} className="absolute duration-300 top-1/2 z-[3] -translate-y-1/2 right-5 size-8 xxl:size-10 rounded-full bg-neutral-900 text-neutral-0">
          <i className="las la-angle-right"></i>
        </button>

        <div className="overflow-x-auto scroll-smooth" style={{ scrollbarWidth: 'none' }} ref={containerRef}>
          <div className="min-w-max w-full flex gap-4" id="gallery">
            {stories.map((story, index) => (
              <div key={index} className="relative" onClick={() => handleImageClick(index)}>
                <img src={story.src} width="174" className="rounded-xl cursor-pointer" alt={story.alt} />
                {story.isAddStory ? (
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <button className="bg-neutral-0 dark:bg-neutral-500 size-8 rounded-full f-center mb-3">
                      <i className="las la-plus text-primary-300 text-xl"></i>
                    </button>
                    <p className="text-xs text-center text-neutral-0">Add Story</p>
                  </div>
                ) : (
                  <img src={story.userSrc} width="32" className="border border-neutral-0 dark:border-neutral-904 rounded-full absolute top-3 left-3" alt={story.userAlt} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Lightbox open={open} close={() => setOpen(false)} slides={stories.map((story) => ({ src: story.src }))} index={currentIndex} />
    </div>
  )
}

export default Story
