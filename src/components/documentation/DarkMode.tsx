import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { solarizedDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import CodeHighlight from '../shared/CodeHighlight'

const DarkMode = () => {
  const { isDark, changeTheme, layout } = useLayout()
  return (
    <div className="space-y-4 xl:space-y-6">
      <h2 className="mb-5">Dark Mode</h2>
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">How to Switch Dark Mode?</h4>
        <p className="mb-6">You can easily switch the theme of the application by clicking the moon/sun icon in the top right corner of the application.</p>

        <CodeHighlight>
          <div className="mt-6">
            <div className="space-y-10">
              {isDark ? (
                <button onClick={() => changeTheme('light')} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-xl dark:border-neutral-500 dark:bg-neutral-700', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
                  <i className="las la-sun"></i>
                </button>
              ) : (
                <button onClick={() => changeTheme('dark')} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-xl dark:border-neutral-500 dark:bg-neutral-700', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
                  <i className="las la-moon"></i>
                </button>
              )}

              <div className="flex items-center gap-4 bb-dashed-n30">
                <button onClick={() => changeTheme('light')} className="border p-6 rounded-lg border-primary-300 dark:border-neutral-500 bg-primary-50 text-primary-300 dark:text-neutral-10 dark:bg-neutral-903">
                  <i className="las la-sun text-3xl"></i>
                </button>
                <button onClick={() => changeTheme('dark')} className="border p-6 rounded-lg dark:border-primary-300 bg-neutral-0 dark:text-primary-300 dark:bg-neutral-903">
                  <i className="las la-moon text-3xl"></i>
                </button>
              </div>
            </div>
          </div>
          {`<div className="mt-6">        
  <div className="space-y-10">
    {isDark ? (
      <button onClick={() => changeTheme('light')} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-xl dark:border-neutral-500 dark:bg-neutral-700', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
        <i className="las la-sun"></i>
      </button>
    ) : (
      <button onClick={() => changeTheme('dark')} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-xl dark:border-neutral-500 dark:bg-neutral-700', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
        <i className="las la-moon"></i>
      </button>
    )}

    <div className="flex items-center gap-4 bb-dashed-n30">
      <button onClick={() => changeTheme('light')} className="border p-6 rounded-lg border-primary-300 dark:border-neutral-500 bg-primary-50 text-primary-300 dark:text-neutral-10 dark:bg-neutral-903">
        <i className="las la-sun text-3xl"></i>
      </button>
      <button onClick={() => changeTheme('dark')} className="border p-6 rounded-lg dark:border-primary-300 bg-neutral-0 dark:text-primary-300 dark:bg-neutral-903">
        <i className="las la-moon text-3xl"></i>
      </button>
    </div>
  </div>
</div>`}
        </CodeHighlight>
      </div>
      {/* // <!-- custom css for dark mode --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Custom Css for Dark Mode</h4>
        <p className="mb-6">You can write your own custom css for dark mode by overriding the default css. use this following code to write your own custom css for dark mode.</p>
        <SyntaxHighlighter language="css" style={solarizedDark} showLineNumbers customStyle={{ borderRadius: '10px' }}>
          {`body.dark //selector{
  //your custom css
}`}
        </SyntaxHighlighter>

        <p>This code only works in dark mode.</p>
      </div>
    </div>
  )
}

export default DarkMode
