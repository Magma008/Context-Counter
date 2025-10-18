import ReactDOM from 'react-dom/client'
import './index.css'
import Root from './root/index.jsx'
import CounterProvider from './context/counter/index.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <CounterProvider>
    <Root/>
  </CounterProvider>
)
