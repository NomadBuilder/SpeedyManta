import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource/dm-mono/latin-400.css'
import '@fontsource/dm-mono/latin-500.css'
import './index.css'
import Process from './Process.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Process />
  </StrictMode>,
)
