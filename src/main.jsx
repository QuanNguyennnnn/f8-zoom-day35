import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import AppRoutes from './components/AppRoutes.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>{/* khi deploy GH Pages: thêm basename="/f8-zoom-day35" */}
      <AppRoutes />
    </HashRouter>
  </React.StrictMode>
)
