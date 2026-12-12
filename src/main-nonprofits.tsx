import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/bricolage-grotesque/wdth.css'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import './index.css'
import Nonprofits from './Nonprofits.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Nonprofits />
  </StrictMode>,
)
