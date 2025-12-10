import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'
import { useState } from 'react'
const groupButtons = [
  {
    title: 'left',
    icon: 'las la-align-left text-2xl'
  },
  {
    title: 'center',
    icon: 'las la-align-center text-2xl'
  },
  {
    title: 'right',
    icon: 'las la-align-right text-2xl'
  },
  {
    title: 'justify',
    icon: 'las la-align-justify text-2xl'
  }
]
const tabs = ['contained', 'outlined', 'text', 'soft', 'floating-action', 'toggle']
const Buttons = () => {
  const [activeTab, setActiveTab] = useState(tabs[0])
  const [selected, setSelected] = useState(groupButtons[0].title)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Buttons" items={['Components', 'Buttons']} />
      <section className="white-box space-y-4 xl:space-y-6">
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Solid Buttons</h4>
          <CodeHighlight>
            <div className="flex flex-wrap gap-4 xxl:gap-6">
              <button className="btn-default">Default</button>
              <button className="btn-primary">Primary</button>
              <button className="btn-secondary">Secondary</button>
              <button className="btn-info">Info</button>
              <button className="btn-success">Success</button>
              <button className="btn-warning">Warning</button>
              <button className="btn-error">Error</button>
              <button className="btn-disabled" disabled>
                Disabled
              </button>
            </div>
            {`<div  className="flex flex-wrap gap-4 xxl:gap-6">
  <button className="btn-default">Default</button>
  <button className="btn-primary">Primary</button>
  <button className="btn-secondary">Secondary</button>
  <button className="btn-info">Info</button>
  <button className="btn-success">Success</button>
  <button className="btn-warning">Warning</button>
  <button className="btn-error">Error</button>
  <button className="btn-disabled" disabled>Disabled</button>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Outlined Buttons --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Outlined Buttons</h4>
          <CodeHighlight>
            <div className="flex flex-wrap gap-4 xxl:gap-6">
              <button className="btn-default-outlined">Default</button>
              <button className="btn-primary-outlined">Primary</button>
              <button className="btn-secondary-outlined">Secondary</button>
              <button className="btn-info-outlined">Info</button>
              <button className="btn-success-outlined">Success</button>
              <button className="btn-warning-outlined">Warning</button>
              <button className="btn-error-outlined">Error</button>
              <button className="btn-disabled-outlined" disabled>
                Disabled
              </button>
            </div>
            {`    <div className="flex flex-wrap gap-4 xxl:gap-6">
  <button className="btn-default-outlined">Default</button>
  <button className="btn-primary-outlined">Primary</button>
  <button className="btn-secondary-outlined">Secondary</button>
  <button className="btn-info-outlined">Info</button>
  <button className="btn-success-outlined">Success</button>
  <button className="btn-warning-outlined">Warning</button>
  <button className="btn-error-outlined">Error</button>
  <button className="btn-disabled-outlined" disabled>Disabled</button>
</div> `}
          </CodeHighlight>
        </div>

        {/* <!-- Soft Buttons --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Soft Buttons</h4>
          <CodeHighlight>
            <div className="flex flex-wrap gap-4 xxl:gap-6">
              <button className="btn-default-soft">Default</button>
              <button className="btn-primary-soft">Primary</button>
              <button className="btn-secondary-soft">Secondary</button>
              <button className="btn-info-soft">Info</button>
              <button className="btn-success-soft">Success</button>
              <button className="btn-warning-soft">Warning</button>
              <button className="btn-error-soft">Error</button>
              <button className="btn-disabled-soft" disabled>
                Disabled
              </button>
            </div>
            {`<div  className="flex flex-wrap gap-4 xxl:gap-6">
  <button className="btn-default-soft">Default</button>
  <button className="btn-primary-soft">Primary</button>
  <button className="btn-secondary-soft">Secondary</button>
  <button className="btn-info-soft">Info</button>
  <button className="btn-success-soft">Success</button>
  <button className="btn-warning-soft">Warning</button>
  <button className="btn-error-soft">Error</button>
  <button className="btn-disabled-soft" disabled>Disabled</button>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Text Buttons --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Text Buttons</h4>
          <CodeHighlight>
            <div className="flex flex-wrap gap-3">
              <button className="btn-default-text">Default</button>
              <button className="btn-primary-text">Primary</button>
              <button className="btn-secondary-text">Secondary</button>
              <button className="btn-info-text">Info</button>
              <button className="btn-success-text">Success</button>
              <button className="btn-warning-text">Warning</button>
              <button className="btn-error-text">Error</button>
              <button className="btn-disabled-text" disabled>
                Disabled
              </button>
            </div>
            {`<div className="flex flex-wrap">
    <button className="btn-default-text">Default</button>
    <button className="btn-primary-text">Primary</button>
    <button className="btn-secondary-text">Secondary</button>
    <button className="btn-info-text">Info</button>
    <button className="btn-success-text">Success</button>
    <button className="btn-warning-text">Warning</button>
    <button className="btn-error-text">Error</button>
    <button className="btn-disabled-text" disabled>Disabled</button>
  </div>`}
          </CodeHighlight>
        </div>

        {/* sizes */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Sizes</h4>
          <CodeHighlight>
            <div className="flex flex-wrap items-center gap-4">
              <button className="btn-small">Primary</button>
              <button className="btn-primary">Primary</button>
              <button className="btn-large">Primary</button>
            </div>
            {`<div className="flex flex-wrap items-center gap-4">
  <button className="btn-small">Primary</button>
  <button className="btn-primary">Primary</button>
  <button className="btn-large">Primary</button>
</div>`}
          </CodeHighlight>
        </div>
      </section>
    </div>
  )
}

export default Buttons
