import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './assets/fonts/line-awesome/css/line-awesome.min.css'
import './assets/scss/main.scss'
import { LayoutProvider } from './utils/layoutProvider'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <LayoutProvider>
      <App />
    </LayoutProvider>
  </React.StrictMode>
)
