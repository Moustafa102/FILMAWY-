import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import store from './Store/index.js';
import { Provider } from 'react-redux';
import i18n from './i18n/config.js';  // eslint-disable-line


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>

      <App />

    </Provider>
  </StrictMode>,
)
