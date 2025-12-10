import BreadCrumb from '@/components/shared/BreadCrumb'
import ControlledAccordion from '@/components/shared/ControlledAccordion'
import UnControlledAccordion from '@/components/shared/UnControlledAccordion'
const accordions = [
  {
    id: 1,
    opened: true,
    que: 'Accordion 01',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 2,
    que: 'Accordion 02',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 3,
    que: 'Accordion 03',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 4,
    que: 'Accordion 04',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 5,
    que: 'Accordion 05',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  }
]
const accordionsTwo = [
  {
    id: 1,
    num: 'Accordion 01',
    que: 'How can i contact customer support?',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 2,
    num: 'Accordion 02',
    que: 'Is there a return policy?',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 3,
    num: 'Accordion 03',
    que: 'How can i contact customer support?',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 4,
    num: 'Accordion 04',
    que: 'How do i create a support ticket?',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  },
  {
    id: 5,
    num: 'Accordion 05',
    que: 'How do i track my order?',
    ans: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English.'
  }
]
const Accordion = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Accordion" items={['Pages', 'Accordion']} />
      <section className="white-box">
        <div className=" flex flex-col gap-10 lg:gap-[60px]">
          {/* <!-- Simple Accordion --> */}
          <div className="n20-box">
            <h3 className="bb-dashed-n40">Always Open</h3>
            <div className="relative w-full mx-auto overflow-hidden text-sm font-normal flex flex-col gap-4 lg:gap-6">
              {accordions.map(({ id, que, ans, opened }) => (
                <UnControlledAccordion opened={opened} key={id} ans={ans} que={que} />
              ))}
            </div>
          </div>
          <div className="n20-box">
            <h3 className="bb-dashed-n40">Open One At A Time</h3>
            <ControlledAccordion items={accordionsTwo} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Accordion
