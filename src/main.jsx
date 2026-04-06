import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import NavigationBar from './components/NavigationBar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import "remixicon/fonts/remixicon.css";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <div className="container mx-auto px-4">
        <NavigationBar />
        <App />
        <Footer />
        <ScrollToTop />
      </div>
    </BrowserRouter>
  </StrictMode>,
)
