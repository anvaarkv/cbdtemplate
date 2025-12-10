import { solarizedDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'

import SyntaxHighlighter from 'react-syntax-highlighter'

const Color = () => {
  return (
    <div className="space-y-4 xl:space-y-6">
      <h2 className="mb-5">Change Color</h2>
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Color Variables</h4>
        <p className="mb-5">
          To change the color of the website, you can change the color variables in the <code>src/scss/_utilities.scss</code> file.
        </p>
        <p className="mb-5">
          For example, to change the primary color, you can change the <code>--primary-color</code> variable. For flexibility, we use rgb color format. You can use any color format. But you have to convert it into rgb format. You can use{' '}
          <a href="https://www.rapidtables.com/convert/color/hex-to-rgb.html" target="_blank" className="text-primary-300 underline font-semibold">
            hex to rgb converter
          </a>{' '}
          to convert it into rgb format.
        </p>
        <SyntaxHighlighter language="css" style={solarizedDark} showLineNumbers customStyle={{ borderRadius: '10px' }}>
          {`:root {
  --primary-color: 44 123 229;
  --secondary-color: 142 51 255;
  --info-color: 0 184 217;
  --success-color: 34 197 94;
  --warning-color: 257 171 0;
  --error-color: 255 86 48;
}`}
        </SyntaxHighlighter>
      </div>
      {/* <!-- Installation --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Tailwind Color</h4>
        <p className="mb-6">
          Besides this colors variables, you can also change the tailwind color palette in the <code>tailwind.config.js</code> file.
        </p>
        <div className="code">
          <SyntaxHighlighter language="js" style={solarizedDark} showLineNumbers customStyle={{ borderRadius: '10px' }}>
            {`colors: {
  transparent: 'transparent',
  primary: {
    5: 'rgb(var(--primary-color)/.05)',
    50: 'rgb(var(--primary-color)/.10)',
    75: 'rgb(var(--primary-color)/.20)',
    100: 'rgb(var(--primary-color)/.30)',
    200: 'rgb(var(--primary-color)/.60)',
    300: 'rgb(var(--primary-color)/1)',
    400: 'rgb(var(--primary-color)/1.2)',
    500: 'rgb(var(--primary-color)/1.4)'
  },
  secondary: {
    50: '#f4ebff',
    75: '#d1abff',
    100: '#bd89ff',
    200: '#a156ff',
    300: 'rgb(var(--secondary-color)/1)',
    400: '#6324b3',
    500: '#571f9c'
  },
  info: {
    50: '#e6f8fb',
    75: '#96e2ef',
    100: '#6bd6e9',
    200: '#2bc4df',
    300: 'rgb(var(--info-color)/1)',
    400: '#008198',
    500: '#007084'
  },
  success: {
    50: '#e9f9ef',
    75: '#a4e7bd',
    100: '#7fdda2',
    200: '#48cf79',
    300: 'rgb(var(--success-color)/1)',
    400: '#188a42',
    500: '#157839'
  },
  warning: {
    50: '#fff7e6',
    75: '#ffdd96',
    100: '#ffce6b',
    200: '#ffb92b',
    300: 'rgb(var(--warning-color)/1)',
    400: '#b37800',
    500: '#9c6800'
  },
  error: {
    50: '#ffeeea',
    75: '#ffbaaa',
    100: '#ff9d87',
    200: '#ff7353',
    300: 'rgb(var(--error-color)/1)',
    400: '#b33c22',
    500: '#9c341d'
  },
  neutral: {
    0: '#FFFFFF',
    10: '#FAFAFB',
    20: '#f5f6f6',
    30: '#ebeced',
    40: '#dfe0e2',
    50: '#c2c4c8',
    60: '#b3b6bb',
    70: '#a7aab0',
    80: '#999ca3',
    90: '#8a8e95',
    100: '#7b8088',
    200: '#6d717b',
    300: '#5e636e',
    400: '#525763',
    500: '#434956',
    600: '#373d4b',
    700: '#262d3b',
    800: '#171f2e',
    900: '#0b1323',
    903: '#23262B',
    904: '#1D1E24'
  }
}`}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  )
}

export default Color
