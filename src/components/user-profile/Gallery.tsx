import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import CustomSelect from '../shared/CustomSelect'

const images = [
  { href: '/images/carousel/thumb-4.png', src: '/images/carousel/thumb-4.png' },
  { href: '/images/carousel/basic-2.png', src: '/images/carousel/basic-2.png' },
  { href: '/images/carousel/basic-3.png', src: '/images/carousel/basic-3.png' },
  { href: '/images/carousel/basic-4.png', src: '/images/carousel/basic-4.png' },
  { href: '/images/carousel/basic-6.png', src: '/images/carousel/basic-6.png' },
  { href: '/images/carousel/basic-4.png', src: '/images/carousel/basic-4.png' },
  { href: '/images/carousel/basic-5.png', src: '/images/carousel/basic-5.png' },
  { href: '/images/carousel/basic-caption-3.png', src: '/images/carousel/basic-caption-3.png' },
  { href: '/images/carousel/basic-1.png', src: '/images/carousel/basic-1.png' },
  { href: '/images/carousel/basic-caption-1.png', src: '/images/carousel/basic-caption-1.png' },
  { href: '/images/carousel/thumb-1.png', src: '/images/carousel/thumb-1.png' },
  { href: '/images/carousel/basic-caption-2.png', src: '/images/carousel/basic-caption-2.png' }
]

const Gallery = () => {
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleImageClick = (index: number) => {
    setCurrentIndex(index)
    setOpen(true)
  }

  return (
    <div className="col-span-12 white-box">
      <div className="bb-dashed-n30 flex justify-between items-center">
        <h4>Gallery</h4>
        <div className="flex items-center gap-3">
          <span>Sort By : </span>
          <CustomSelect
            options={[
              { label: 'All', value: 'all' },
              { label: 'New', value: 'new' },
              { label: 'Old', value: 'old' }
            ]}
          />
        </div>
      </div>
      <div className="gallery grid grid-cols-12 gap-4 xxl:gap-6">
        {images.map((image, index) => (
          <div key={index} className="col-span-12 md:col-span-6 xxl:col-span-4 xxxl:col-span-3">
            <img src={image.src} className="w-full rounded-xl h-full object-center object-cover cursor-pointer" alt="" onClick={() => handleImageClick(index)} />
          </div>
        ))}
      </div>
      <Lightbox open={open} close={() => setOpen(false)} slides={images.map((image) => ({ src: image.src }))} index={currentIndex} />
    </div>
  )
}

export default Gallery
