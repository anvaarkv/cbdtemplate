import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/default-highlight'
import { monokai } from 'react-syntax-highlighter/dist/esm/styles/hljs'

const Layout = () => {
  return (
    <div className="space-y-4 xl:space-y-6">
      <h2 className="mb-5">Dashboard Layout</h2>
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Learn How to Change or Customize Dashboard Layout</h4>
        <p className="mb-4">
          Softify has 3 different layout options. You can choose between a vertical layout, a horizontal layout. If you want to use a different layout, you can do so by changing the layout option in the configuration file. Change your desired layout at top of the
          <code>src/assets/js/main.js</code> file.
        </p>

        <SyntaxHighlighter language="javascript" showLineNumbers style={monokai}>
          {`export const themeConfig: ThemeConfig = {    
    layout: 'vertical', // vertical, hovered, horizontal    
}`}
        </SyntaxHighlighter>
      </div>

      {/* <!-- keep a single layout --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Keep a Single Layout</h4>
        <p className="mb-4">
          If you want to keep a single layout, you can do so by changing the navigation file. open <code>src/components/shared/Navigation.tsx</code> file and you will see three different layout options. remove the other two layout options and keep only one layout option As shown this in this image.
        </p>
        <img src="/images/layout.png" className="rounded-xl mb-4" alt="" />
      </div>

      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Remove Customizer</h4>
        <p className="mb-4">
          If you want to remove customizer. open <code>src/components/navigation/Topbar.tsx</code> file and remove the <code>Customizer</code> component from the topbar.
        </p>
        <img src="/images/customizer.png" className="rounded-xl mb-4" alt="" />
      </div>
    </div>
  )
}

export default Layout
