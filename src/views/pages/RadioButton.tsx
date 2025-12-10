import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'

const RadioButton = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Radio Button" items={['Pages', 'Radio Button']} />
      <section className="white-box space-y-4 xxl:space-y-6">
        {/* <!-- Colors --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Colors</h4>
          <CodeHighlight>
            <div className="flex flex-wrap gap-6">
              <div className="custom-radio">
                <input type="radio" id="default" name="color" />
                <label htmlFor="default">Default</label>
              </div>
              <div className="custom-radio">
                <input type="radio" id="primary" name="color" defaultChecked />
                <label htmlFor="primary" className="primary">
                  Primary
                </label>
              </div>
              {/* <!-- secondary --> */}
              <div className="custom-radio">
                <input type="radio" id="secondary" name="color" />
                <label htmlFor="secondary" className="secondary">
                  Secondary
                </label>
              </div>
              <div className="custom-radio">
                <input type="radio" id="info" name="color" />
                <label htmlFor="info" className="info">
                  Info
                </label>
              </div>
              <div className="custom-radio">
                <input type="radio" id="success" name="color" />
                <label htmlFor="success" className="success">
                  Success
                </label>
              </div>
              <div className="custom-radio">
                <input type="radio" id="error" name="color" />
                <label htmlFor="error" className="error">
                  Error
                </label>
              </div>
              <div className="custom-radio">
                <input type="radio" id="disabled" name="color" disabled />
                <label htmlFor="disabled" className="disabled">
                  Disabled
                </label>
              </div>
            </div>

            {` <div className="flex flex-wrap gap-6">
      <div className="custom-radio">
        <input type="radio" id="default" name="color" />
        <label htmlFor="default">Default</label>
      </div>
      <div className="custom-radio">
        <input type="radio" id="primary" name="color" />
        <label htmlFor="primary" className="primary">
          Primary
        </label>
      </div>
      {/* <!-- secondary --> */}
      <div className="custom-radio">
        <input type="radio" id="secondary" name="color" />
        <label htmlFor="secondary" className="secondary">
          Secondary
        </label>
      </div>
      <div className="custom-radio">
        <input type="radio" id="info" name="color" />
        <label htmlFor="info" className="info">
          Info
        </label>
      </div>
      <div className="custom-radio">
        <input type="radio" id="success" name="color" />
        <label htmlFor="success" className="success">
          Success
        </label>
      </div>
      <div className="custom-radio">
        <input type="radio" id="error" name="color" />
        <label htmlFor="error" className="error">
          Error
        </label>
      </div>
      <div className="custom-radio">
        <input type="radio" id="disabled" name="color" disabled />
        <label htmlFor="disabled" className="disabled">
          Disabled
        </label>
      </div>
    </div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Sizes --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Sizes</h4>
          <CodeHighlight>
            <div className="flex gap-6">
              <label htmlFor="big" className="flex items-center gap-2 top-radio">
                <input type="radio" id="big" name="size" className="sr-only peer/top" />
                <span className="circle !size-7 peer-checked/top:after:absolute peer-checked/top:after:size-2 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Large</span>
              </label>
              <label htmlFor="medium" className="flex items-center gap-2 top-radio">
                <input type="radio" id="medium" name="size" className="sr-only peer/top" defaultChecked />
                <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Medium</span>
              </label>
              <label htmlFor="small" className="flex items-center gap-2 top-radio">
                <input type="radio" id="small" name="size" className="sr-only peer/top" />
                <span className="circle !size-4 !border peer-checked/top:after:absolute peer-checked/top:after:size-1 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Small</span>
              </label>
            </div>
            {`   <div className="flex gap-6">
              <label htmlFor="big" className="flex items-center gap-2 top-radio">
                <input type="radio" id="big" name="size" className="sr-only peer/top" />
                <span className="circle !size-7 peer-checked/top:after:absolute peer-checked/top:after:size-2 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Large</span>
              </label>
              <label htmlFor="medium" className="flex items-center gap-2 top-radio">
                <input type="radio" id="medium" name="size" className="sr-only peer/top" />
                <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Medium</span>
              </label>
              <label htmlFor="small" className="flex items-center gap-2 top-radio">
                <input type="radio" id="small" name="size" className="sr-only peer/top" />
                <span className="circle !size-4 !border peer-checked/top:after:absolute peer-checked/top:after:size-1 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Small</span>
              </label>
            </div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Placement --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Placement</h4>
          <CodeHighlight>
            <div className="flex gap-6 items-center">
              <label htmlFor="top" className="flex items-center flex-col gap-2 top-radio">
                <input type="radio" id="top" name="position" className="sr-only peer/top" />
                <span>Top</span>
                <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
              </label>
              <label htmlFor="start" className="flex items-center gap-2 top-radio">
                <input type="radio" id="start" name="position" className="sr-only peer/top" />
                <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Start</span>
              </label>
              <label htmlFor="end" className="flex items-center gap-2 top-radio">
                <input type="radio" id="end" name="position" className="sr-only peer/top" />
                <span>End</span>
                <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
              </label>
              <label htmlFor="bottom" className="flex items-center flex-col gap-2 top-radio">
                <input type="radio" id="bottom" name="position" className="sr-only peer/top" />
                <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
                <span>Bottom</span>
              </label>
            </div>
            {`
<div className="flex gap-6 items-center">
  <label htmlFor="top" className="flex items-center flex-col gap-2 top-radio">
    <input type="radio" id="top" name="position" className="sr-only peer/top" />
    <span>Top</span>
    <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
  </label>
  <label htmlFor="start" className="flex items-center gap-2 top-radio">
    <input type="radio" id="start" name="position" className="sr-only peer/top" />
    <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
    <span>Start</span>
  </label>
  <label htmlFor="end" className="flex items-center gap-2 top-radio">
    <input type="radio" id="end" name="position" className="sr-only peer/top" />
    <span>End</span>
    <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
  </label>
  <label htmlFor="bottom" className="flex items-center flex-col gap-2 top-radio">
    <input type="radio" id="bottom" name="position" className="sr-only peer/top" />
    <span className="circle peer-checked/top:after:absolute peer-checked/top:after:size-1.5 peer-checked/top:after:block peer-checked/top:after:rounded-full peer-checked/top:after:left-1/2 peer-checked/top:after:top-1/2 peer-checked/top:after:-translate-y-1/2 peer-checked/top:after:-translate-x-1/2 peer-checked/top:after:bg-neutral-700 dark:peer-checked/top:after:bg-neutral-20"></span>
    <span>Bottom</span>
  </label>
</div>
`}
          </CodeHighlight>
        </div>
      </section>
    </div>
  )
}

export default RadioButton
