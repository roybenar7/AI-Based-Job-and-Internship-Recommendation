import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/theme.css';
import './styles/global.css';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './styles/auth.css';
import './styles/dashboard.css';
import './styles/profile.css';
import './styles/jobs.css';
import { loadSettings, applyDisplay } from './services/settingsService.js';

applyDisplay(loadSettings());

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
