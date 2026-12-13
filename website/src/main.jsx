import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Site from './site/Site.jsx'

// /#replica is the menu alone, full screen, as before the website. Everything else is the website.
const replica = window.location.hash === '#replica'

if (replica) {
  document.documentElement.lang = 'de'
  document.title = 'GrandTheftMenu – Web-Replica'
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {replica ? <App /> : <Site />}
  </StrictMode>,
)
