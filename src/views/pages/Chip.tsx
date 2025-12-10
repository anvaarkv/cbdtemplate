import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'

const Chip = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Chip" items={['Components', 'Chip']} />
      <div className="white-box grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-6">
        {/* <!-- Basic --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Filled</h4>
          <CodeHighlight>
            <div className="flex flex-col items-start gap-4">
              <div className="chip default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
              <div className="chip primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Primary Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Primary Clickable</span>
              </div>
              {/* <!-- secondary chip --> */}
              <div className="chip secondary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Secondary Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip secondary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Secondary Clickable</span>
              </div>
              {/* <!-- success chip --> */}
              <div className="chip success">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Success Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip success">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Success Clickable</span>
              </div>
              {/* <!-- warning chip --> */}
              <div className="chip warning">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Warning Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip warning">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Warning Clickable</span>
              </div>
              {/* <!-- error chip --> */}
              <div className="chip error">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Error Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip error">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Error Clickable</span>
              </div>
            </div>
            {`<div className="flex flex-col items-start gap-4">
<div className="chip default">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Default Deletable</span>
<span className="icon cursor-pointer">
<i className="las la-times text-xs"></i>
</span>
</div>
<div className="chip default">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Default Clickable</span>
</div>
<div className="chip primary">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Primary Deletable</span>
<span className="icon cursor-pointer">
<i className="las la-times text-xs"></i>
</span>
</div>
<div className="chip primary">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Primary Clickable</span>
</div>
{/* <!-- secondary chip --> */}
<div className="chip secondary">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Secondary Deletable</span>
<span className="icon cursor-pointer">
<i className="las la-times text-xs"></i>
</span>
</div>
<div className="chip secondary">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Secondary Clickable</span>
</div>
{/* <!-- success chip --> */}
<div className="chip success">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Success Deletable</span>
<span className="icon cursor-pointer">
<i className="las la-times text-xs"></i>
</span>
</div>
<div className="chip success">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Success Clickable</span>
</div>
{/* <!-- warning chip --> */}
<div className="chip warning">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Warning Deletable</span>
<span className="icon cursor-pointer">
<i className="las la-times text-xs"></i>
</span>
</div>
<div className="chip warning">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Warning Clickable</span>
</div>
{/* <!-- error chip --> */}
<div className="chip error">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Error Deletable</span>
<span className="icon cursor-pointer">
<i className="las la-times text-xs"></i>
</span>
</div>
<div className="chip error">
<span className="icon">
<i className="las la-layer-group"></i>
</span>
<span>Error Clickable</span>
</div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Outlined --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Outlined</h4>
          <CodeHighlight>
            <div className="flex flex-col items-start gap-4">
              <div className="chip outlined-default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip outlined-default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
              <div className="chip outlined-primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Primary Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip outlined-primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Primary Clickable</span>
              </div>
              {/* <!-- secondary chip --> */}
              <div className="chip outlined-secondary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Secondary Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip outlined-secondary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Secondary Clickable</span>
              </div>
              {/* <!-- success chip --> */}
              <div className="chip outlined-success">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Success Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip outlined-success">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Success Clickable</span>
              </div>
              {/* <!-- warning chip --> */}
              <div className="chip outlined-warning">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Warning Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip outlined-warning">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Warning Clickable</span>
              </div>
              {/* <!-- error chip --> */}
              <div className="chip outlined-error">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Error Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip outlined-error">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Error Clickable</span>
              </div>
            </div>
            {`<div className="flex flex-col items-start gap-4">
  <div className="chip outlined-default">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip outlined-default">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
  <div className="chip outlined-primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Primary Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip outlined-primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Primary Clickable</span>
  </div>
  {/* <!-- secondary chip --> */}
  <div className="chip outlined-secondary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Secondary Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip outlined-secondary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Secondary Clickable</span>
  </div>
  {/* <!-- success chip --> */}
  <div className="chip outlined-success">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Success Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip outlined-success">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Success Clickable</span>
  </div>
  {/* <!-- warning chip --> */}
  <div className="chip outlined-warning">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Warning Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip outlined-warning">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Warning Clickable</span>
  </div>
  {/* <!-- error chip --> */}
  <div className="chip outlined-error">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Error Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip outlined-error">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Error Clickable</span>
  </div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Soft --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Soft</h4>
          <CodeHighlight>
            <div className="flex flex-col items-start gap-4">
              <div className="chip soft-default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip soft-default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
              <div className="chip soft-primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Primary Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip soft-primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Primary Clickable</span>
              </div>
              {/* <!-- secondary chip --> */}
              <div className="chip soft-secondary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Secondary Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip soft-secondary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Secondary Clickable</span>
              </div>
              {/* <!-- success chip --> */}
              <div className="chip soft-success">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Success Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip soft-success">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Success Clickable</span>
              </div>
              {/* <!-- warning chip --> */}
              <div className="chip soft-warning">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Warning Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip soft-warning">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Warning Clickable</span>
              </div>
              {/* <!-- error chip --> */}
              <div className="chip soft-error">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Error Deletable</span>
                <span className="icon cursor-pointer">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip soft-error">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Error Clickable</span>
              </div>
            </div>
            {`<div className="flex flex-col items-start gap-4">
  <div className="chip soft-default">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip soft-default">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
  <div className="chip soft-primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Primary Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip soft-primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Primary Clickable</span>
  </div>
  {/* <!-- secondary chip --> */}
  <div className="chip soft-secondary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Secondary Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip soft-secondary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Secondary Clickable</span>
  </div>
  {/* <!-- success chip --> */}
  <div className="chip soft-success">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Success Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip soft-success">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Success Clickable</span>
  </div>
  {/* <!-- warning chip --> */}
  <div className="chip soft-warning">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Warning Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip soft-warning">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Warning Clickable</span>
  </div>
  {/* <!-- error chip --> */}
  <div className="chip soft-error">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Error Deletable</span>
    <span className="icon cursor-pointer">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip soft-error">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Error Clickable</span>
  </div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Disabled --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Disabled</h4>
          <CodeHighlight>
            <div className="flex flex-col items-start gap-4">
              <div className="chip disabled">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon">
                  <i className="las la-times text-xs"></i>
                </span>
              </div>
              <div className="chip disabled">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
            </div>
            {`<div className="flex flex-col items-start gap-4">
  <div className="chip disabled">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon">
      <i className="las la-times text-xs"></i>
    </span>
  </div>
  <div className="chip disabled">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Custom Icon --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Custom Icon</h4>
          <CodeHighlight>
            <div className="flex flex-col items-start gap-4">
              <div className="chip default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon">
                  <i className="las la-check"></i>
                </span>
              </div>
              <div className="chip default">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
            </div>
            {`<div className="flex flex-col items-start gap-4">
  <div className="chip default">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon">
      <i className="las la-check"></i>
    </span>
  </div>
  <div className="chip default">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Sizes --> */}
        <div className="white-box">
          <h4 className="bb-dashed-n30">Sizes</h4>
          <CodeHighlight>
            <div className="flex flex-col items-start gap-4">
              <div className="chip primary large">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon">
                  <i className="las la-check"></i>
                </span>
              </div>
              <div className="chip large primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
              <div className="chip primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon">
                  <i className="las la-check"></i>
                </span>
              </div>
              <div className="chip primary">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
              <div className="chip primary small">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Deletable</span>
                <span className="icon">
                  <i className="las la-check"></i>
                </span>
              </div>
              <div className="chip primary small">
                <span className="icon">
                  <i className="las la-layer-group"></i>
                </span>
                <span>Default Clickable</span>
              </div>
            </div>
            {`<div className="flex flex-col items-start gap-4">
  <div className="chip primary large">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon">
      <i className="las la-check"></i>
    </span>
  </div>
  <div className="chip large primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
  <div className="chip primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon">
      <i className="las la-check"></i>
    </span>
  </div>
  <div className="chip primary">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
  <div className="chip primary small">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Deletable</span>
    <span className="icon">
      <i className="las la-check"></i>
    </span>
  </div>
  <div className="chip primary small">
    <span className="icon">
      <i className="las la-layer-group"></i>
    </span>
    <span>Default Clickable</span>
  </div>
</div>`}
          </CodeHighlight>
        </div>
      </div>
    </div>
  )
}

export default Chip
