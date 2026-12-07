
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ATMProvider } from "./context/ATMContext";

createRoot(document.getElementById('root')).render(
 <ATMProvider>
    <App />
  </ATMProvider>
)
