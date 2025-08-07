import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'
import { NotesProvider } from './themes/NotesProvider.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NotesProvider>
      <BrowserRouter>
        <App />
        <Toaster position='top-center' />
      </BrowserRouter>
    </NotesProvider>
  </StrictMode>,
)
