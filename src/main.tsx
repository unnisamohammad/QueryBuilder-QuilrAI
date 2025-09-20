import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryBuilder } from './assets/components/QueryBuilder.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <QueryBuilder />
  </StrictMode>,
)
