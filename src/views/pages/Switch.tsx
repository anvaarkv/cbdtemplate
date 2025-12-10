import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'

const Switch = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Switch" items={['Pages', 'Switch']} />
      <div className="white-box space-y-4 xxl:space-y-6">
        {/* <!-- Colors --> */}
        <div className="col-span-12 white-box lg:col-span-6">
          {/* <!-- Simple --> */}
          <h4 className="bb-dashed-n30">Colors</h4>

          <CodeHighlight>
            <div className="flex flex-wrap items-start gap-4 lg:gap-6">
              <label htmlFor="switch13" className="switch flex justify-center">
                <input id="switch13" type="checkbox" defaultChecked />
                <span className="inner"></span>
                Default
              </label>
              <label htmlFor="switch14" className="switch flex justify-center">
                <input id="switch14" type="checkbox" defaultChecked />
                <span className="inner primary"></span>
                Primary
              </label>
              <label htmlFor="switch15" className="switch flex justify-center">
                <input id="switch15" type="checkbox" defaultChecked />
                <span className="inner secondary"></span>
                Secondary
              </label>
              <label htmlFor="switch16" className="switch flex justify-center">
                <input id="switch16" type="checkbox" defaultChecked />
                <span className="inner info"></span>
                Info
              </label>
              <label htmlFor="switch17" className="switch flex justify-center">
                <input id="switch17" type="checkbox" defaultChecked />
                <span className="inner success"></span>
                Success
              </label>
              <label htmlFor="switch18" className="switch flex justify-center">
                <input id="switch18" type="checkbox" defaultChecked />
                <span className="inner warning"></span>
                Warning
              </label>
              <label htmlFor="switch19" className="switch flex justify-center">
                <input id="switch19" type="checkbox" defaultChecked />
                <span className="inner error"></span>
                Error
              </label>
              <label htmlFor="switch20" className="switch flex justify-center">
                <input id="switch20" type="checkbox" defaultChecked disabled />
                <span className="inner disabled"></span>
                Disabled
              </label>
            </div>

            {`
<div className="flex flex-wrap items-start gap-4 lg:gap-6">
  <label htmlFor="switch13" className="switch flex justify-center">
    <input id="switch13" type="checkbox" defaultChecked />
    <span className="inner"></span>
    Default
  </label>
  <label htmlFor="switch14" className="switch flex justify-center">
    <input id="switch14" type="checkbox" defaultChecked />
    <span className="inner primary"></span>
    Primary
  </label>
  <label htmlFor="switch15" className="switch flex justify-center">
    <input id="switch15" type="checkbox" defaultChecked />
    <span className="inner secondary"></span>
    Secondary
  </label>
  <label htmlFor="switch16" className="switch flex justify-center">
    <input id="switch16" type="checkbox" defaultChecked />
    <span className="inner info"></span>
    Info
  </label>
  <label htmlFor="switch17" className="switch flex justify-center">
    <input id="switch17" type="checkbox" defaultChecked />
    <span className="inner success"></span>
    Success
  </label>
  <label htmlFor="switch18" className="switch flex justify-center">
    <input id="switch18" type="checkbox" defaultChecked />
    <span className="inner warning"></span>
    Warning
  </label>
  <label htmlFor="switch19" className="switch flex justify-center">
    <input id="switch19" type="checkbox" defaultChecked />
    <span className="inner error"></span>
    Error
  </label>
  <label htmlFor="switch20" className="switch flex justify-center">
    <input id="switch20" type="checkbox" defaultChecked disabled />
    <span className="inner disabled"></span>
    Disabled
  </label>
</div>
  `}
          </CodeHighlight>
        </div>

        {/* <!-- Placement --> */}
        <div className="col-span-12 lg:col-span-6">
          <div className="white-box">
            {/* <!-- Simple --> */}
            <h4 className="bb-dashed-n30">Placement</h4>
            <CodeHighlight>
              <div className="flex flex-wrap gap-4 lg:gap-6">
                <label htmlFor="switch9" className="switch flex flex-col">
                  Top
                  <input id="switch9" type="checkbox" />
                  <span className="inner primary"></span>
                </label>
                <label htmlFor="switch10" className="switch flex">
                  Start
                  <input id="switch10" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                </label>
                <label htmlFor="switch11" className="switch flex flex-col">
                  <input id="switch11" type="checkbox" />
                  <span className="inner primary"></span>
                  Bottom
                </label>
                <label htmlFor="switch12" className="switch flex">
                  <input id="switch12" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                  End
                </label>
              </div>
              {`
      <div className="flex flex-wrap gap-4 lg:gap-6">
      <label htmlFor="switch9" className="switch flex flex-col">
        Top
        <input id="switch9" type="checkbox" />
        <span className="inner primary"></span>
      </label>
      <label htmlFor="switch10" className="switch flex">
        Start
        <input id="switch10" type="checkbox" defaultChecked />
        <span className="inner primary"></span>
      </label>
      <label htmlFor="switch11" className="switch flex flex-col">
        <input id="switch11" type="checkbox" />
        <span className="inner primary"></span>
        Bottom
      </label>
      <label htmlFor="switch12" className="switch flex">
        <input id="switch12" type="checkbox" defaultChecked />
        <span className="inner primary"></span>
        End
      </label>
    </div>
    `}
            </CodeHighlight>
          </div>
        </div>

        {/* <!-- Sizes --> */}
        <div className="col-span-12 white-box lg:col-span-6">
          {/* <!-- Simple --> */}
          <h4 className="bb-dashed-n30">Sizes</h4>
          <CodeHighlight>
            <div className="flex flex-wrap gap-4">
              <label htmlFor="switch5" className="switch">
                <input id="switch5" type="checkbox" defaultChecked />
                <span className="inner large primary"></span>
              </label>
              <label htmlFor="switch6" className="switch">
                <input id="switch6" type="checkbox" defaultChecked />
                <span className="inner primary"></span>
              </label>
              <label htmlFor="switch7" className="switch">
                <input id="switch7" type="checkbox" defaultChecked />
                <span className="inner small primary"></span>
              </label>
            </div>
            {`
    <div className="flex flex-wrap gap-4">
      <label htmlFor="switch5" className="switch">
        <input id="switch5" type="checkbox" defaultChecked />
        <span className="inner large primary"></span>
      </label>
      <label htmlFor="switch6" className="switch">
        <input id="switch6" type="checkbox" defaultChecked />
        <span className="inner primary"></span>
      </label>
      <label htmlFor="switch7" className="switch">
        <input id="switch7" type="checkbox" defaultChecked />
        <span className="inner small primary"></span>
      </label>
    </div>
          `}
          </CodeHighlight>
        </div>
      </div>
    </div>
  )
}

export default Switch
