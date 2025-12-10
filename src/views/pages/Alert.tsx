import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'

const Alert = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Alert" items={['Pages', 'Alert']} />
      <div className="white-box space-y-4 xxl:space-y-6">
        {/* <!-- Standard --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Standard</h4>
          <CodeHighlight>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-info-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-info-circle text-3xl text-info-300"></i>
                  <span className="l-text font-medium text-info-500">This is an info alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-info-500"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-success-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-check-circle text-3xl text-success-300"></i>
                  <span className="l-text font-medium text-success-500">This is an success alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-success-500"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-warning-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-exclamation-triangle text-3xl text-warning-300"></i>
                  <span className="l-text font-medium text-warning-500">This is an warning alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-warning-500"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-error-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-times-circle text-3xl text-error-300"></i>
                  <span className="l-text font-medium text-error-500">This is an error alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-error-500"></i>
                </span>
              </div>
            </div>
            {`  <div className="flex flex-col gap-4 lg:gap-6">
    <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-info-300/10 flex justify-between items-center">
      <div className="flex gap-5 items-center">
        <i className="las la-info-circle text-3xl text-info-300"></i>
        <span className="l-text font-medium text-info-500">This is an info alert — check it out!</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-info-500"></i>
      </span>
    </div>
    <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-success-300/10 flex justify-between items-center">
      <div className="flex gap-5 items-center">
        <i className="las la-check-circle text-3xl text-success-300"></i>
        <span className="l-text font-medium text-success-500">This is an success alert — check it out!</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-success-500"></i>
      </span>
    </div>
    <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-warning-300/10 flex justify-between items-center">
      <div className="flex gap-5 items-center">
        <i className="las la-exclamation-triangle text-3xl text-warning-300"></i>
        <span className="l-text font-medium text-warning-500">This is an warning alert — check it out!</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-warning-500"></i>
      </span>
    </div>
    <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-error-300/10 flex justify-between items-center">
      <div className="flex gap-5 items-center">
        <i className="las la-times-circle text-3xl text-error-300"></i>
        <span className="l-text font-medium text-error-500">This is an error alert — check it out!</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-error-500"></i>
      </span>
    </div>
  </div>`}
          </CodeHighlight>
        </div>
        {/* <!-- Outlined --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Outlined</h4>
          <CodeHighlight>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-info-300/20 bg-info-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-info-circle text-3xl text-info-300"></i>
                  <span className="l-text font-medium text-info-500">This is an info alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-info-500"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-success-300/20 bg-success-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-check-circle text-3xl text-success-300"></i>
                  <span className="l-text font-medium text-success-500">This is an success alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-success-500"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-warning-300/20 bg-warning-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-exclamation-triangle text-3xl text-warning-300"></i>
                  <span className="l-text font-medium text-warning-500">This is an warning alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-warning-500"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-error-300/20 bg-error-300/10 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-times-circle text-3xl text-error-300"></i>
                  <span className="l-text font-medium text-error-500">This is an error alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl text-error-500"></i>
                </span>
              </div>
            </div>
            {`<div className="flex flex-col gap-4 lg:gap-6">
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-info-300/20 bg-info-300/10 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-info-circle text-3xl text-info-300"></i>
      <span className="l-text font-medium text-info-500">This is an info alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl text-info-500"></i>
    </span>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-success-300/20 bg-success-300/10 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-check-circle text-3xl text-success-300"></i>
      <span className="l-text font-medium text-success-500">This is an success alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl text-success-500"></i>
    </span>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-warning-300/20 bg-warning-300/10 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-exclamation-triangle text-3xl text-warning-300"></i>
      <span className="l-text font-medium text-warning-500">This is an warning alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl text-warning-500"></i>
    </span>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-error-300/20 bg-error-300/10 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-times-circle text-3xl text-error-300"></i>
      <span className="l-text font-medium text-error-500">This is an error alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl text-error-500"></i>
    </span>
  </div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Actions --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Actions</h4>
          <CodeHighlight>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="py-3 px-4 flex-wrap gap-4 rounded-xl border border-info-300/20 bg-primary-300/10 flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <i className="las la-info-circle text-3xl text-info-300"></i>
                  <span className="m-text font-medium text-info-500">This is an info alert — check it out!</span>
                </div>
                <button className="rounded-lg py-2 px-5 bg-info-75 font-semibold">Action</button>
              </div>
              <div className="py-3 px-4 flex-wrap gap-4 rounded-xl border border-info-300/20 bg-info-300 flex justify-between items-center">
                <div className="flex gap-4 items-center text-neutral-0">
                  <i className="las la-info-circle text-3xl"></i>
                  <span className="m-text font-medium">This is an info alert — check it out!</span>
                </div>
                <div className="flex gap-4">
                  <button className="rounded-lg py-2 px-5 bg-transparent text-white font-semibold border border-neutral-20">Undo</button>
                  <button className="rounded-lg py-2 px-5 bg-neutral-0 text-info-300 border border-neutral-0 font-semibold">Action</button>
                </div>
              </div>

              <div className="py-3 px-4 flex-wrap gap-4 rounded-xl border border-info-300/20 bg-info-300/10 flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <i className="las la-info-circle text-3xl text-info-300"></i>
                  <span className="m-text font-medium text-info-500">This is an info alert — check it out!</span>
                </div>
                <div className="flex gap-4">
                  <button className="rounded-lg py-2 px-5 bg-transparent text-info-500 font-semibold border border-info-500">Undo</button>
                  <button className="rounded-lg py-2 px-5 bg-info-500 text-neutral-0 border border-info-500 font-semibold">Action</button>
                </div>
              </div>
            </div>
            {`<div className="flex flex-col gap-4 lg:gap-6">
  <div className="py-3 px-4 flex-wrap gap-4 rounded-xl border border-info-300/20 bg-primary-300/10 flex justify-between items-center">
    <div className="flex gap-4 items-center">
      <i className="las la-info-circle text-3xl text-info-300"></i>
      <span className="m-text font-medium text-info-500">This is an info alert — check it out!</span>
    </div>
    <button className="rounded-lg py-2 px-5 bg-info-75 font-semibold">Action</button>
  </div>
  <div className="py-3 px-4 flex-wrap gap-4 rounded-xl border border-info-300/20 bg-info-300 flex justify-between items-center">
    <div className="flex gap-4 items-center text-neutral-0">
      <i className="las la-info-circle text-3xl"></i>
      <span className="m-text font-medium">This is an info alert — check it out!</span>
    </div>
    <div className="flex gap-4">
      <button className="rounded-lg py-2 px-5 bg-transparent text-white font-semibold border border-neutral-20">Undo</button>
      <button className="rounded-lg py-2 px-5 bg-neutral-0 text-info-300 border border-neutral-0 font-semibold">Action</button>
    </div>
  </div>

  <div className="py-3 px-4 flex-wrap gap-4 rounded-xl border border-info-300/20 bg-info-300/10 flex justify-between items-center">
    <div className="flex gap-4 items-center">
      <i className="las la-info-circle text-3xl text-info-300"></i>
      <span className="m-text font-medium text-info-500">This is an info alert — check it out!</span>
    </div>
    <div className="flex gap-4">
      <button className="rounded-lg py-2 px-5 bg-transparent text-info-500 font-semibold border border-info-500">Undo</button>
      <button className="rounded-lg py-2 px-5 bg-info-500 text-neutral-0 border border-info-500 font-semibold">Action</button>
    </div>
  </div>
</div>`}
          </CodeHighlight>
        </div>

        {/* <!-- Filled --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Filled</h4>
          <CodeHighlight>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl text-neutral-0 bg-info-300 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-info-circle text-3xl"></i>
                  <span className="l-text font-medium">This is an info alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl text-neutral-0 bg-success-300 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-check-circle text-3xl"></i>
                  <span className="l-text font-medium">This is an success alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-warning-300 text-neutral-0 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-exclamation-triangle text-3xl"></i>
                  <span className="l-text font-medium">This is an warning alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl"></i>
                </span>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-error-300 text-neutral-0 flex justify-between items-center">
                <div className="flex gap-5 items-center">
                  <i className="las la-times-circle text-3xl"></i>
                  <span className="l-text font-medium">This is an error alert — check it out!</span>
                </div>
                <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                  <i className="las la-times text-2xl"></i>
                </span>
              </div>
            </div>
            {`<div className="flex flex-col gap-4 lg:gap-6">
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl text-neutral-0 bg-info-300 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-info-circle text-3xl"></i>
      <span className="l-text font-medium">This is an info alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl"></i>
    </span>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl text-neutral-0 bg-success-300 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-check-circle text-3xl"></i>
      <span className="l-text font-medium">This is an success alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl"></i>
    </span>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-warning-300 text-neutral-0 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-exclamation-triangle text-3xl"></i>
      <span className="l-text font-medium">This is an warning alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl"></i>
    </span>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl bg-error-300 text-neutral-0 flex justify-between items-center">
    <div className="flex gap-5 items-center">
      <i className="las la-times-circle text-3xl"></i>
      <span className="l-text font-medium">This is an error alert — check it out!</span>
    </div>
    <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
      <i className="las la-times text-2xl"></i>
    </span>
  </div>
</div>`}
          </CodeHighlight>
        </div>
        {/* <!-- Description --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Description</h4>
          <CodeHighlight>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-info-300/20 bg-info-300/10">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex gap-4 items-center">
                    <i className="las la-info-circle text-3xl text-info-300"></i>
                    <span className="l-text font-medium text-info-500">Info</span>
                  </div>
                  <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                    <i className="las la-times text-2xl text-info-500"></i>
                  </span>
                </div>
                <p className="text-sm">
                  This is an info alert — <span className="font-semibold">check it out!</span>
                </p>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-primary-300/20 bg-primary-300/10">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex gap-4 items-center">
                    <i className="las la-info-circle text-3xl text-primary-300"></i>
                    <span className="l-text font-medium text-primary-500">Info</span>
                  </div>
                  <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                    <i className="las la-times text-2xl text-primary-500"></i>
                  </span>
                </div>
                <p className="text-sm">
                  This is an info alert — <span className="font-semibold">check it out!</span>
                </p>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-warning-300/20 bg-warning-300/10">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex gap-4 items-center">
                    <i className="las la-info-circle text-3xl text-warning-300"></i>
                    <span className="l-text font-medium text-warning-500">Info</span>
                  </div>
                  <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                    <i className="las la-times text-2xl text-warning-500"></i>
                  </span>
                </div>
                <p className="text-sm">
                  This is an info alert — <span className="font-semibold">check it out!</span>
                </p>
              </div>
              <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-error-300/20 bg-error-300/10">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex gap-4 items-center">
                    <i className="las la-info-circle text-3xl text-error-300"></i>
                    <span className="l-text font-medium text-error-500">Info</span>
                  </div>
                  <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
                    <i className="las la-times text-2xl text-error-500"></i>
                  </span>
                </div>
                <p className="text-sm">
                  This is an info alert — <span className="font-semibold">check it out!</span>
                </p>
              </div>
            </div>
            {`<div className="flex flex-col gap-4 lg:gap-6">
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-info-300/20 bg-info-300/10">
    <div className="flex justify-between items-center mb-3">
      <div className="flex gap-4 items-center">
        <i className="las la-info-circle text-3xl text-info-300"></i>
        <span className="l-text font-medium text-info-500">Info</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-info-500"></i>
      </span>
    </div>
    <p className="text-sm">
      This is an info alert — <span className="font-semibold">check it out!</span>
    </p>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-primary-300/20 bg-primary-300/10">
    <div className="flex justify-between items-center mb-3">
      <div className="flex gap-4 items-center">
        <i className="las la-info-circle text-3xl text-primary-300"></i>
        <span className="l-text font-medium text-primary-500">Info</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-primary-500"></i>
      </span>
    </div>
    <p className="text-sm">
      This is an info alert — <span className="font-semibold">check it out!</span>
    </p>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-warning-300/20 bg-warning-300/10">
    <div className="flex justify-between items-center mb-3">
      <div className="flex gap-4 items-center">
        <i className="las la-info-circle text-3xl text-warning-300"></i>
        <span className="l-text font-medium text-warning-500">Info</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-warning-500"></i>
      </span>
    </div>
    <p className="text-sm">
      This is an info alert — <span className="font-semibold">check it out!</span>
    </p>
  </div>
  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-error-300/20 bg-error-300/10">
    <div className="flex justify-between items-center mb-3">
      <div className="flex gap-4 items-center">
        <i className="las la-info-circle text-3xl text-error-300"></i>
        <span className="l-text font-medium text-error-500">Info</span>
      </div>
      <span className="cursor-pointer size-9 rounded-full hover:bg-info-300/20 duration-300 flex items-center justify-center">
        <i className="las la-times text-2xl text-error-500"></i>
      </span>
    </div>
    <p className="text-sm">
      This is an info alert — <span className="font-semibold">check it out!</span>
    </p>
  </div>
</div>`}
          </CodeHighlight>
        </div>
      </div>
    </div>
  )
}

export default Alert
