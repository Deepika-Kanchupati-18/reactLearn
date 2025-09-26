import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Home } from './home.jsx'
import { AuthContextProvider } from './services/context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <App />
  </StrictMode>,

  //<BrowserRouter>
  //  <AuthContextProvider>
  //     <Home></Home>
  //    </AuthContextProvider>
  //</BrowserRouter>
  
)
