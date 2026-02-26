import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { WallpaperProvider } from './context/WallpaperContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WallpaperProvider>
      <App />
    </WallpaperProvider>
  </StrictMode>,
)