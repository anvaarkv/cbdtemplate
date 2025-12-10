import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'
const TimeLine = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Timeline" items={['Components', 'Timeline']} />
      <section className="white-box space-y-4 xxl:space-y-6">
        <div>
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Default</h4>
            <CodeHighlight>
              <div className="flex justify-end">
                <div className="timeline-1 flex w-1/2 flex-col gap-10">
                  <p>Success</p>
                  <p>Warning</p>
                  <p>Error</p>
                </div>
              </div>
              {`<div className="flex justify-end">
  <div className="timeline-1 flex w-1/2 flex-col gap-10">
    <p>Success</p>
    <p>Warning</p>
    <p>Error</p>
  </div>
</div>`}
            </CodeHighlight>
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Right</h4>
            <CodeHighlight>
              <div className="flex justify-end">
                <div className="timeline-1 flex w-1/2 flex-col gap-10">
                  <p>Success</p>
                  <p>Warning</p>
                  <p>Error</p>
                </div>
              </div>
              {`<div className="flex justify-end">
  <div className="timeline-1 flex w-1/2 flex-col gap-10">
    <p>Success</p>
    <p>Warning</p>
    <p>Error</p>
  </div>
</div>`}
            </CodeHighlight>
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Alternating</h4>
            <CodeHighlight>
              <div className="flex justify-center">
                <div className="timeline-2 flex w-full flex-col gap-10">
                  <p className="right">Success</p>
                  <p className="left">Warning</p>
                  <p className="right">Error</p>
                </div>
              </div>
              {`<div className="flex justify-center">
  <div className="timeline-2 flex w-full flex-col gap-10">
    <p className="right">Success</p>
    <p className="left">Warning</p>
    <p className="right">Error</p>
  </div>
</div>`}
            </CodeHighlight>
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Filled</h4>
            <CodeHighlight>
              <div className="flex justify-center">
                <div className="timeline-2 flex w-full flex-col gap-10">
                  <p className="right">Default</p>
                  <p className="left primary">Primary</p>
                  <p className="right secondary">Secondary</p>
                  <p className="left info">Info</p>
                  <p className="right success">Success</p>
                  <p className="left warning">Warning</p>
                  <p className="right error">Error</p>
                </div>
              </div>
              {`<div className="flex justify-center">
  <div className="timeline-2 flex w-full flex-col gap-10">
    <p className="right">Default</p>
    <p className="left primary">Primary</p>
    <p className="right secondary">Secondary</p>
    <p className="left info">Info</p>
    <p className="right success">Success</p>
    <p className="left warning">Warning</p>
    <p className="right error">Error</p>
  </div>
</div>`}
            </CodeHighlight>
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Outlined</h4>
            <CodeHighlight>
              <div className="flex justify-center">
                <div className="timeline-3 flex w-full flex-col gap-10">
                  <p className="right">Default</p>
                  <p className="left primary">Primary</p>
                  <p className="right secondary">Secondary</p>
                  <p className="left info">Info</p>
                  <p className="right success">Success</p>
                  <p className="left warning">Warning</p>
                  <p className="right error">Error</p>
                </div>
              </div>
              {`<div className="flex justify-center">
<div className="timeline-3 flex w-full flex-col gap-10">
  <p className="right">Default</p>
  <p className="left primary">Primary</p>
  <p className="right secondary">Secondary</p>
  <p className="left info">Info</p>
  <p className="right success">Success</p>
  <p className="left warning">Warning</p>
  <p className="right error">Error</p>
</div>
</div>`}
            </CodeHighlight>
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Opposite Content</h4>
            <CodeHighlight>
              <div className="flex justify-center">
                <div className="timeline-3 flex w-full flex-col gap-10">
                  <div className="flex">
                    <p className="left text-neutral-300 dark:text-neutral-20">Default</p>
                    <p className="font-medium">Default</p>
                  </div>
                  <div className="flex">
                    <p className="left font-medium primary">Primary</p>
                    <p className="text-neutral-300 dark:text-neutral-20">Primary</p>
                  </div>
                  <div className="flex">
                    <p className="left text-neutral-300 dark:text-neutral-20 secondary">Secondary</p>
                    <p className="font-medium">Secondary</p>
                  </div>
                  <div className="flex">
                    <p className="left font-medium info">Info</p>
                    <p className="text-neutral-300 dark:text-neutral-20">Info</p>
                  </div>
                  <div className="flex">
                    <p className="left text-neutral-300 dark:text-neutral-20 success">Success</p>
                    <p className="font-medium">Success</p>
                  </div>
                  <div className="flex">
                    <p className="left font-medium warning">Warning</p>
                    <p className="text-neutral-300 dark:text-neutral-20">Warning</p>
                  </div>
                  <div className="flex">
                    <p className="left text-neutral-300 dark:text-neutral-20 error after:hidden">Error</p>
                    <p className="font-medium">Error</p>
                  </div>
                </div>
              </div>
              {`<div className="flex justify-center">
  <div className="timeline-3 flex w-full flex-col gap-10">
    <div className="flex">
      <p className="left text-neutral-300 dark:text-neutral-20">Default</p>
      <p className="font-medium">Default</p>
    </div>
    <div className="flex">
      <p className="left font-medium primary">Primary</p>
      <p className="text-neutral-300 dark:text-neutral-20">Primary</p>
    </div>
    <div className="flex">
      <p className="left text-neutral-300 dark:text-neutral-20 secondary">Secondary</p>
      <p className="font-medium">Secondary</p>
    </div>
    <div className="flex">
      <p className="left font-medium info">Info</p>
      <p className="text-neutral-300 dark:text-neutral-20">Info</p>
    </div>
    <div className="flex">
      <p className="left text-neutral-300 dark:text-neutral-20 success">Success</p>
      <p className="font-medium">Success</p>
    </div>
    <div className="flex">
      <p className="left font-medium warning">Warning</p>
      <p className="text-neutral-300 dark:text-neutral-20">Warning</p>
    </div>
    <div className="flex">
      <p className="left text-neutral-300 dark:text-neutral-20 error after:hidden">Error</p>
      <p className="font-medium">Error</p>
    </div>
  </div>
</div>`}
            </CodeHighlight>
          </div>
        </div>

        {/* <!-- customized --> */}
        <div className="col-span-12">
          <div className="rounded-xl bg-neutral-20 p-3 dark:bg-neutral-903 sm:p-4 md:p-6 xl:p-10">
            <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">Customized</h4>
            <CodeHighlight>
              <div className="flex flex-col gap-14">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] text-end">
                    <p className="m-text mb-1 font-medium">Default</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-neutral-100">
                    <i className="las la-file text-xl"></i>
                  </div>
                  <div className="w-[48%] self-start">
                    <p>09:30 am</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] self-start text-end">
                    <p>09:30 am</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-primary-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-primary-300">
                    <i className="las la-image text-xl"></i>
                  </div>
                  <div className="w-[48%] text-start">
                    <p className="m-text mb-1 font-medium">Primary</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] text-end">
                    <p className="m-text mb-1 font-medium">Secondary</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-secondary-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-secondary-300">
                    <i className="las la-music text-xl"></i>
                  </div>
                  <div className="w-[48%] self-start">
                    <p>09:30 am</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] self-start text-end">
                    <p>09:30 am</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-info-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-info-300">
                    <i className="las la-tv text-xl"></i>
                  </div>
                  <div className="w-[48%] text-start">
                    <p className="m-text mb-1 font-medium">Info</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] text-end">
                    <p className="m-text mb-1 font-medium">Success</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-success-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-success-300">
                    <i className="las la-chart-line text-xl"></i>
                  </div>
                  <div className="w-[48%] self-start">
                    <p>09:30 am</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] self-start text-end">
                    <p>09:30 am</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-warning-300 text-neutral-700 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-warning-300">
                    <i className="lab la-dropbox text-xl"></i>
                  </div>
                  <div className="w-[48%] text-start">
                    <p className="m-text mb-1 font-medium">Warning</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-[48%] text-end">
                    <p className="m-text mb-1 font-medium">Error</p>
                    <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center rounded-full bg-error-300 text-neutral-0">
                    <i className="las la-frown text-xl"></i>
                  </div>
                  <div className="w-[48%] self-start">
                    <p>09:30 am</p>
                  </div>
                </div>
              </div>
              {`<div className="flex flex-col gap-14">
    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] text-end">
        <p className="m-text mb-1 font-medium">Default</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-neutral-100">
        <i className="las la-file text-xl"></i>
      </div>
      <div className="w-[48%] self-start">
        <p>09:30 am</p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] self-start text-end">
        <p>09:30 am</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-primary-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-primary-300">
        <i className="las la-image text-xl"></i>
      </div>
      <div className="w-[48%] text-start">
        <p className="m-text mb-1 font-medium">Primary</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] text-end">
        <p className="m-text mb-1 font-medium">Secondary</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-secondary-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-secondary-300">
        <i className="las la-music text-xl"></i>
      </div>
      <div className="w-[48%] self-start">
        <p>09:30 am</p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] self-start text-end">
        <p>09:30 am</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-info-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-info-300">
        <i className="las la-tv text-xl"></i>
      </div>
      <div className="w-[48%] text-start">
        <p className="m-text mb-1 font-medium">Info</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
    </div>
    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] text-end">
        <p className="m-text mb-1 font-medium">Success</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-success-300 text-neutral-0 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-success-300">
        <i className="las la-chart-line text-xl"></i>
      </div>
      <div className="w-[48%] self-start">
        <p>09:30 am</p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] self-start text-end">
        <p>09:30 am</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-warning-300 text-neutral-700 after:absolute after:left-1/2 after:top-[110%] after:h-14 after:w-px after:-translate-x-1/2 after:bg-warning-300">
        <i className="lab la-dropbox text-xl"></i>
      </div>
      <div className="w-[48%] text-start">
        <p className="m-text mb-1 font-medium">Warning</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-3">
      <div className="w-[48%] text-end">
        <p className="m-text mb-1 font-medium">Error</p>
        <p className="text-xs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
      <div className="relative flex size-9 items-center justify-center rounded-full bg-error-300 text-neutral-0">
        <i className="las la-frown text-xl"></i>
      </div>
      <div className="w-[48%] self-start">
        <p>09:30 am</p>
      </div>
    </div>
  </div>`}
            </CodeHighlight>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TimeLine
