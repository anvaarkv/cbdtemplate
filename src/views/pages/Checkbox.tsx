import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'
import { useState } from 'react'

const Checkbox = () => {
  const [items, setItems] = useState([
    { title: 'item1', checked: false },
    { title: 'item2', checked: false }
  ])

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Checkbox" items={['Pages', 'Checkbox']} />
      <section className="white-box space-y-4 xxl:space-y-6">
        {/* <!-- colors --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Colors</h4>
          <CodeHighlight>
            <div className="flex flex-wrap items-start gap-4 lg:gap-6">
              <label htmlFor="checkbox22" className="option">
                <input type="checkbox" id="checkbox22" aria-checked="true" defaultChecked />
                <span className="checkbox default"></span>
                Default
              </label>
              <label htmlFor="checkbox23" className="option">
                <input type="checkbox" id="checkbox23" aria-checked="true" defaultChecked />
                <span className="checkbox primary"></span>
                Primary
              </label>
              <label htmlFor="checkbox24" className="option">
                <input type="checkbox" id="checkbox24" aria-checked="true" defaultChecked />
                <span className="checkbox secondary"></span>
                Secondary
              </label>
              <label htmlFor="checkbox25" className="option">
                <input type="checkbox" id="checkbox25" aria-checked="true" defaultChecked />
                <span className="checkbox info"></span>
                Info
              </label>
              <label htmlFor="checkbox26" className="option">
                <input type="checkbox" id="checkbox26" aria-checked="true" defaultChecked />
                <span className="checkbox success"></span>
                Success
              </label>
              <label htmlFor="checkbox27" className="option">
                <input type="checkbox" id="checkbox27" aria-checked="true" defaultChecked />
                <span className="checkbox warning"></span>
                Warning
              </label>
              <label htmlFor="checkbox28" className="option">
                <input type="checkbox" id="checkbox28" aria-checked="true" defaultChecked />
                <span className="checkbox error"></span>
                Error
              </label>
              <label htmlFor="checkbox29" className="option !cursor-default text-neutral-50">
                <input type="checkbox" id="checkbox29" aria-checked="true" disabled defaultChecked />
                <span className="checkbox disabled"></span>
                Disabled
              </label>
            </div>
            {`<div className="flex flex-wrap items-start gap-4 lg:gap-6">
    <label htmlFor="checkbox22" className="option">
      <input type="checkbox" id="checkbox22" aria-checked="true" defaultChecked />
      <span className="checkbox default"></span>
      Default
    </label>
    <label htmlFor="checkbox23" className="option">
      <input type="checkbox" id="checkbox23" aria-checked="true" defaultChecked />
      <span className="checkbox primary"></span>
      Primary
    </label>
    <label htmlFor="checkbox24" className="option">
      <input type="checkbox" id="checkbox24" aria-checked="true" defaultChecked />
      <span className="checkbox secondary"></span>
      Secondary
    </label>
    <label htmlFor="checkbox25" className="option">
      <input type="checkbox" id="checkbox25" aria-checked="true" defaultChecked />
      <span className="checkbox info"></span>
      Info
    </label>
    <label htmlFor="checkbox26" className="option">
      <input type="checkbox" id="checkbox26" aria-checked="true" defaultChecked />
      <span className="checkbox success"></span>
      Success
    </label>
    <label htmlFor="checkbox27" className="option">
      <input type="checkbox" id="checkbox27" aria-checked="true" defaultChecked />
      <span className="checkbox warning"></span>
      Warning
    </label>
    <label htmlFor="checkbox28" className="option">
      <input type="checkbox" id="checkbox28" aria-checked="true" defaultChecked />
      <span className="checkbox error"></span>
      Error
    </label>
    <label htmlFor="checkbox29" className="option !cursor-default text-neutral-50">
      <input type="checkbox" id="checkbox29" aria-checked="true" disabled defaultChecked />
      <span className="checkbox disabled"></span>
      Disabled
    </label>
  </div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Placement --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Placement</h4>
          <CodeHighlight>
            <div className="checkboxes-container flex gap-4 lg:gap-6">
              <label htmlFor="checkbox6" className="option flex flex-col gap-2">
                Top
                <input type="checkbox" id="checkbox6" name="checkbox6" aria-checked="false" />
                <span className="checkbox"></span>
              </label>
              <label htmlFor="checkbox7" className="option">
                Start
                <input type="checkbox" id="checkbox7" name="checkbox7" aria-checked="false" />
                <span className="checkbox"></span>
              </label>
              <label htmlFor="checkbox8" className="option flex flex-col">
                <input type="checkbox" id="checkbox8" name="checkbox8" aria-checked="false" />
                <span className="checkbox"></span>
                Bottom
              </label>
              <label htmlFor="checkbox9" className="option">
                <input type="checkbox" id="checkbox9" name="checkbox9" aria-checked="false" />
                <span className="checkbox"></span>
                Right
              </label>
            </div>

            {`<div className="checkboxes-container flex gap-4 lg:gap-6">
    <label htmlFor="checkbox6" className="option flex flex-col gap-2">
      Top
      <input type="checkbox" id="checkbox6" name="checkbox6" aria-checked="false" />
      <span className="checkbox"></span>
    </label>
    <label htmlFor="checkbox7" className="option">
      Start
      <input type="checkbox" id="checkbox7" name="checkbox7" aria-checked="false" />
      <span className="checkbox"></span>
    </label>
    <label htmlFor="checkbox8" className="option flex flex-col">
      <input type="checkbox" id="checkbox8" name="checkbox8" aria-checked="false" />
      <span className="checkbox"></span>
      Bottom
    </label>
    <label htmlFor="checkbox9" className="option">
      <input type="checkbox" id="checkbox9" name="checkbox9" aria-checked="false" />
      <span className="checkbox"></span>
      Right
    </label>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- sizes --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Custom Icon and Sizes</h4>
          <CodeHighlight>
            <div className="flex gap-4 flex-wrap lg:gap-6">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="peer/check hidden" id="checkbox19" />
                <i className="lar la-heart text-2xl peer-checked/check:text-error-300"></i>
                <label htmlFor="checkbox19" className="cursor-pointer select-none text-xl">
                  Custom Icon
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="peer/check hidden" id="checkbox20" />
                <i className="las la-clock text-xl peer-checked/check:text-error-300"></i>
                <label htmlFor="checkbox20" className="cursor-pointer select-none">
                  Custom Icon
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="peer/check hidden" id="checkbox21" />
                <i className="las la-cog peer-checked/check:text-error-300"></i>
                <label htmlFor="checkbox21" className="cursor-pointer select-none text-xs">
                  Custom Icon
                </label>
              </div>
            </div>
            {` <div className="flex gap-4 flex-wrap lg:gap-6">
      <div className="flex items-center gap-2">
        <input type="checkbox" className="peer/check hidden" id="checkbox19" />
        <i className="lar la-heart text-2xl peer-checked/check:text-error-300"></i>
        <label htmlFor="checkbox19" className="cursor-pointer select-none text-xl">
          Custom Icon
        </label>
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" className="peer/check hidden" id="checkbox20" />
        <i className="las la-clock text-xl peer-checked/check:text-error-300"></i>
        <label htmlFor="checkbox20" className="cursor-pointer select-none">
          Custom Icon
        </label>
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" className="peer/check hidden" id="checkbox21" />
        <i className="las la-cog peer-checked/check:text-error-300"></i>
        <label htmlFor="checkbox21" className="cursor-pointer select-none text-xs">
          Custom Icon
        </label>
      </div>
    </div>`}
          </CodeHighlight>
        </div>
      </section>
    </div>
  )
}

export default Checkbox
