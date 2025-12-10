import About from '@/components/about/About'
import ProjectOverview from '@/components/about/ProjectOverview'
import Team from '@/components/about/Team'
import Testimonials from '@/components/about/Testimonials'
import WhyChoose from '@/components/about/WhyChoose'
import BreadCrumb from '@/components/shared/BreadCrumb'

const AboutPage = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb items={['Pages', 'About']} title="About" />
      <About />
      <WhyChoose />
      <ProjectOverview />
      <Team />
      <Testimonials />
    </div>
  )
}

export default AboutPage
