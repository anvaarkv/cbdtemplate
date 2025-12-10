import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'

const Stepper = () => {
  const [stepperOne, setStepperOne] = useState(1)
  const [stepperTwo, setStepperTwo] = useState(1)
  const [stepperThree, setStepperThree] = useState(1)
  const [stepperFour, setStepperFour] = useState(1)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Stepper" items={['Components', 'Stepper']} />
      <section className="white-box">
        <div className=" grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 flex flex-col gap-6 md:gap-8 xl:gap-10">
            {/* <!-- Horizontal Linear Stepper --> */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Horizontal Linear Stepper</h4>
              <div className="flex flex-col gap-4 rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 sm:p-4 md:p-6 xxl:gap-6 xl:p-8">
                <div className="flex items-center gap-1 sm:gap-3 md:gap-4 xxl:gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-full bg-primary-300 text-neutral-0">{stepperOne == 1 ? <span>1</span> : <i className="las la-check"></i>}</div>
                    <p className="text-xs sm:m-text font-medium">Select campaign settings</p>
                  </div>
                  <span className="h-px grow bg-neutral-40 dark:bg-neutral-400 hidden sm:block"></span>
                  <div className="flex items-center gap-2">
                    <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperOne >= 2 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperOne > 2 ? <i className="las la-check"></i> : <span>2</span>}</div>
                    <p className="text-xs sm:m-text font-medium">Create an ad group</p>
                  </div>
                  <span className="h-px grow bg-neutral-40 dark:bg-neutral-400 hidden sm:block"></span>
                  <div className="flex items-center gap-2">
                    <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperOne >= 3 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperOne > 3 ? <i className="las la-check"></i> : <span>3</span>}</div>
                    <p className="text-xs sm:m-text font-medium">Create an ad</p>
                  </div>
                </div>
                <div className="min-h-32 rounded-xl border border-neutral-30 bg-neutral-20 p-3 dark:border-neutral-500 dark:bg-neutral-903 sm:px-5 sm:py-4 lg:px-6">{stepperOne < 4 ? <span>Step {stepperOne} </span> : <span>All steps completed - you're finished</span>}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {stepperOne < 4 && (
                      <button className="btn-primary" onClick={() => setStepperOne(stepperOne + 1)}>
                        Next
                      </button>
                    )}
                    {stepperOne == 4 && (
                      <button className="btn-primary" onClick={() => setStepperOne(1)}>
                        Reset
                      </button>
                    )}
                    {stepperOne == 2 && (
                      <button className="btn-primary" onClick={() => setStepperOne(stepperOne + 1)}>
                        Reset
                      </button>
                    )}
                  </div>
                  {stepperOne < 4 && (
                    <button disabled={stepperOne == 1} className={cn(stepperOne == 1 ? 'btn-disabled-text' : 'btn-primary-text')} onClick={() => setStepperOne(stepperOne - 1)}>
                      Back
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Linear stepper  */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Linear Linear Stepper</h4>
              <div className="flex flex-col gap-4 rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 sm:p-4 md:p-6 xxl:gap-6 xl:p-8">
                <div className="flex items-center gap-1 sm:gap-3 md:gap-4 xxl:gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-full bg-primary-300 text-neutral-0">{stepperTwo == 1 ? <span>1</span> : <i className="las la-check"></i>}</div>
                    <p className="text-xs sm:m-text font-medium">Select campaign settings</p>
                  </div>
                  <span className="h-px grow bg-neutral-40 dark:bg-neutral-400 hidden sm:block"></span>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperTwo >= 2 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperTwo > 2 ? <i className="las la-check"></i> : <span>2</span>}</div>
                    <p className="text-xs sm:m-text font-medium">Create an ad group</p>
                  </div>
                  <span className="h-px grow bg-neutral-40 dark:bg-neutral-400 hidden sm:block"></span>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperTwo >= 3 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperTwo > 3 ? <i className="las la-check"></i> : <span>3</span>}</div>
                    <p className="text-xs sm:m-text font-medium">Create an ad</p>
                  </div>
                </div>
                <div className="min-h-32 rounded-xl border border-neutral-30 bg-neutral-20 p-3 dark:border-neutral-500 dark:bg-neutral-903 sm:px-5 sm:py-4 lg:px-6">{stepperTwo < 4 ? <span>Step {stepperTwo} </span> : <span>All steps completed - you're finished</span>}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {stepperTwo < 4 && (
                      <button className="btn-primary" onClick={() => setStepperTwo(stepperTwo + 1)}>
                        Next
                      </button>
                    )}
                    {stepperTwo == 4 && (
                      <button className="btn-primary" onClick={() => setStepperTwo(1)}>
                        Reset
                      </button>
                    )}
                    {stepperTwo == 2 && (
                      <button className="btn-primary" onClick={() => setStepperTwo(stepperTwo + 1)}>
                        Reset
                      </button>
                    )}
                  </div>
                  {stepperTwo < 4 && (
                    <button disabled={stepperTwo == 1} className={cn(stepperTwo == 1 ? 'btn-disabled-text' : 'btn-primary-text')} onClick={() => setStepperOne(stepperTwo - 1)}>
                      Back
                    </button>
                  )}
                </div>
              </div>
            </div>
            {/* Vertical Alternative stepper  */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Vertical Alternative Stepper</h4>
              <div className="flex flex-col gap-4 rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 sm:p-4 md:p-6 xxl:gap-6 xl:p-8">
                <div className="flex flex-col gap-6 lg:gap-8 xl:gap-10">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="flex size-6 items-center justify-center rounded-full bg-primary-300 text-neutral-0">{stepperThree == 1 ? <span>1</span> : <i className="las la-check"></i>}</div>
                      <p className="text-xs sm:m-text font-medium">Select campaign settings</p>
                    </div>
                    <AnimateHeight height={stepperThree == 1 ? 'auto' : 0}>
                      <div className="pl-8">
                        <p className="mb-6 mt-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore dolor, reprehenderit officiis perspiciatis incidunt sit voluptatem dolorem autem itaque quo voluptatem dolorem autem itaque quo?</p>
                        <div className="flex items-center">
                          <button className="btn-small px-5 py-2 text-sm xxl:py-2" onClick={() => setStepperThree(stepperThree + 1)}>
                            Continue
                          </button>
                          <button disabled={stepperThree == 1} className="btn-disabled-text">
                            Back
                          </button>
                        </div>
                      </div>
                    </AnimateHeight>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperThree >= 2 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperThree >= 2 ? <i className="las la-check"></i> : <span>2</span>}</div>
                      <p className="text-xs sm:m-text font-medium">Create an ad group</p>
                    </div>
                    <AnimateHeight height={stepperThree == 2 ? 'auto' : 0}>
                      <div className="pl-8">
                        <p className="mb-6 mt-4">An ad group contains one or more ads which target a shared set of keywords.</p>
                        <div className="flex items-center">
                          <button className="btn-small px-5 py-2 text-sm xxl:py-2" onClick={() => setStepperThree(stepperThree + 1)}>
                            Continue
                          </button>
                          <button onClick={() => setStepperThree(stepperThree - 1)} className="btn-primary-text px-5 xxl:py-2">
                            Back
                          </button>
                        </div>
                      </div>
                    </AnimateHeight>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperThree >= 3 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperThree >= 3 ? <i className="las la-check"></i> : <span>3</span>}</div>
                      <p className="text-xs sm:m-text font-medium">Create an ad</p>
                    </div>
                    <AnimateHeight height={stepperThree == 3 ? 'auto' : 0}>
                      <div className="pl-8">
                        <p className="mb-6 mt-4">An ad group contains one or more ads which target a shared set of keywords.</p>
                        <div className="flex items-center">
                          <button onClick={() => setStepperThree(stepperThree + 1)} className="btn-small px-5 py-2 text-sm xxl:py-2">
                            Finish
                          </button>
                          <button onClick={() => setStepperThree(stepperThree - 1)} className="btn-primary-text px-5 xxl:py-2">
                            Back
                          </button>
                        </div>
                      </div>
                    </AnimateHeight>
                  </div>
                </div>
                {stepperThree == 4 && (
                  <div className="min-h-32 rounded-xl border border-neutral-30 bg-neutral-20 p-3 dark:border-neutral-500 dark:bg-neutral-903 sm:px-5 sm:py-4 lg:px-6">
                    <p className="mb-4">All steps completed - you're finished</p>
                    <button className="btn-primary-text rounded-lg px-4 py-2 shadow-md" onClick={() => setStepperThree(1)}>
                      Reset
                    </button>
                  </div>
                )}
              </div>
            </div>
            {/* Customized Stepper */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Linear Linear Stepper</h4>
              <div className="flex flex-col gap-4 rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 sm:p-4 md:p-6 xxl:gap-6 xl:p-8">
                {/* <!-- step one --> */}
                <div className="flex items-center gap-1 sm:gap-3 md:gap-4 xxl:gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-full text-primary-300">{stepperFour == 1 ? <span className="text-2xl">•</span> : <i className="las la-check text-xl"></i>}</div>
                    <p className="text-xs sm:m-text font-medium">Select campaign settings</p>
                  </div>
                  <span className={cn('h-px grow', stepperFour > 1 ? 'bg-primary-300' : 'bg-neutral-40 dark:bg-neutral-400')}></span>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperFour >= 2 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperFour > 2 ? <i className="las la-check"></i> : <span className="text-2xl">•</span>}</div>
                    <p className="text-xs sm:m-text font-medium">Create an ad group</p>
                  </div>
                  <span className={cn('h-px grow', stepperFour > 2 ? 'bg-primary-300' : 'bg-neutral-40 dark:bg-neutral-400')}></span>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', stepperFour >= 3 ? 'bg-primary-300' : 'bg-neutral-80')}>{stepperFour >= 3 ? <i className="las la-check"></i> : <span className="text-2xl">•</span>}</div>
                    <p className="text-xs sm:m-text font-medium">Create an ad</p>
                  </div>
                </div>
                {/* <!-- step two --> */}
                <div className="flex items-start gap-3 md:gap-4 xxl:gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary-300 text-neutral-0 lg:size-[60px]">
                      <i className="las la-cog text-3xl"></i>
                    </div>
                    <p className="m-text pt-6 font-medium">Select campaign settings</p>
                  </div>
                  <span className={cn('mt-6 h-px grow', stepperFour > 1 ? 'bg-primary-300' : 'bg-neutral-40 dark:bg-neutral-400')}></span>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn('flex size-12 items-center justify-center rounded-full text-neutral-0 lg:size-[60px]', stepperFour >= 2 ? 'bg-primary-300' : 'bg-neutral-80')}>
                      <i className="las la-user-plus text-3xl"></i>
                    </div>
                    <p className="m-text pt-6 font-medium">Create an ad group</p>
                  </div>
                  <span className={cn('mt-6 h-px grow', stepperFour > 2 ? 'bg-primary-300' : 'bg-neutral-40 dark:bg-neutral-400')}></span>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn('flex size-12 items-center justify-center rounded-full text-neutral-0 lg:size-[60px]', stepperFour >= 3 ? 'bg-primary-300' : 'bg-neutral-80')}>
                      <i className="las la-tv text-3xl"></i>
                    </div>
                    <p className="m-text pt-6 font-medium">Create an ad</p>
                  </div>
                </div>
                <div className="min-h-32 rounded-xl border border-neutral-30 bg-neutral-20 p-3 dark:border-neutral-500 dark:bg-neutral-903 sm:px-5 sm:py-4 lg:px-6">{stepperFour == 1 ? <p>Select campaign settings...</p> : stepperFour == 2 ? <p>What is an ad group anyways?</p> : stepperFour == 3 ? <p>This is the bit I really care about!</p> : <p>All steps completed - you're finished</p>}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {stepperFour < 4 && (
                      <button className="btn-primary" onClick={() => setStepperFour(stepperFour + 1)}>
                        Next
                      </button>
                    )}
                    {stepperFour == 4 && (
                      <button className="btn-primary" onClick={() => setStepperFour(1)}>
                        Reset
                      </button>
                    )}
                    {stepperFour == 2 && (
                      <button className="btn-primary" onClick={() => setStepperFour(stepperFour + 1)}>
                        Skip
                      </button>
                    )}
                  </div>
                  {stepperFour < 4 && (
                    <button onClick={() => setStepperFour(stepperFour - 1)} disabled={stepperFour == 1} className={cn(stepperFour == 1 ? 'btn-disabled-text' : 'btn-primary-text')}>
                      Back
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Stepper
