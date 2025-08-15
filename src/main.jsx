import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import PizzaStore from './Store/PizzaStore.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={PizzaStore}>
    <App />
    </Provider>
  </StrictMode>,
)
