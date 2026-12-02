import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './index.css'
import App from './App.jsx'
import { SiteProvider } from './context/SiteContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteProvider>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </SiteProvider>
  
  </StrictMode>,
)
