import BreadCrumb from '@/components/shared/BreadCrumb'
import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
const slides = [
  {
    src: '/images/carousel/thumb-1.png'
  },
  {
    src: '/images/carousel/thumb-2.png'
  },
  {
    src: '/images/carousel/thumb-3.png'
  },
  {
    src: '/images/carousel/thumb-4.png'
  },
  {
    src: '/images/carousel/thumb-1.png'
  },
  {
    src: '/images/carousel/thumb-4.png'
  }
]
const LightBoxPage = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Lightbox" items={['Pages', 'Lightbox']} />
      {/* LIghtbox */}
      <section className="white-box">
        <div>
          <h4 className="bb-dashed-n30">Lightbox Gallery</h4>
          <div className="gallery">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {slides.map((slide, index) => (
                <div onClick={() => setOpen(true)} key={index}>
                  <img src={slide.src} className="h-full min-h-[250px] object-cover cursor-pointer object-center rounded-xl" alt="slide image" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <Lightbox open={open} close={() => setOpen(false)} slides={slides} />
      </section>
    </div>
  )
}

export default LightBoxPage
