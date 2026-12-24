import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/montserrat/wght-italic.css'
import './styles/index.css'
import App from './App'

const Router = location.protocol === 'file:' ? HashRouter : BrowserRouter
createRoot(document.getElementById('root')).render(
  <Router>
    <App />
  </Router>,
)
