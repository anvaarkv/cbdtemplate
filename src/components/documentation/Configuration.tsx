import SyntaxHighlighter from 'react-syntax-highlighter'
import { solarizedDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'
const Configuration = () => {
  return (
    <div className="space-y-4 xl:space-y-6">
      <h2 className="mb-5">Configuration</h2>
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Configuration</h4>
        <p className="mb-6">
          Softify has a configuration settings that you can use to customize the behavior of the application. The configuration object is located at <code>./src/utils/themeConfig.ts</code>.
        </p>
        <p className="mb-4">Edit the $themeConfig object to change the behavior of the application.</p>
        <div className="code">
          <SyntaxHighlighter language="jsx" style={solarizedDark} showLineNumbers customStyle={{ borderRadius: '10px' }}>
            {`export const themeConfig: ThemeConfig = {
  layout: 'vertical',
  dir: 'ltr',
  contrast: 'low',
  preset: '44 123 229',
  theme: 'light',
  stretch: false
}`}
          </SyntaxHighlighter>
        </div>
      </div>

      {/* <!-- available options --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Available options</h4>
        <table className="w-full border-collapse border border-neutral-50 dark:border-neutral-700">
          <thead>
            <tr className="bg-neutral-40 dark:bg-neutral-800">
              <th className="border border-neutral-50 dark:border-neutral-700 p-3 text-left">Option</th>
              <th className="border border-neutral-50 dark:border-neutral-700 p-3 text-left">Type</th>
              <th className="border border-neutral-50 dark:border-neutral-700 p-3 text-left">Default</th>
              <th className="border border-neutral-50 dark:border-neutral-700 p-3 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white dark:bg-neutral-900">
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">theme</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">String</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">'light'</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Set the theme of the application. Can be 'light' or 'dark'</td>
            </tr>
            <tr className="bg-neutral-0 dark:bg-neutral-900">
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Layout</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">String</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">'vertical'</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Set the layout of the application. Can be 'vertical', 'hovered' or 'horizontal'</td>
            </tr>
            <tr className="bg-white dark:bg-neutral-900">
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">dir</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">String</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">'ltr'</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Set the direction of the application. Can be 'ltr' or 'rtl'</td>
            </tr>
            <tr className="bg-neutral-0 dark:bg-neutral-900">
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">preset</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">String</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">'44 123 229'</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Set the primary color of the application. Can be a string of three numbers</td>
            </tr>
            <tr className="bg-white dark:bg-neutral-900">
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">contrast</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">String</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">'low'</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Set the contrast of the application. Can be 'low' or 'high'</td>
            </tr>
            <tr className="bg-neutral-0 dark:bg-neutral-900">
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">stretch</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Boolean</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">false</td>
              <td className="border border-neutral-50 dark:border-neutral-700 p-3">Set the stretch of the application. Can be 'true' or 'false'</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Configuration
