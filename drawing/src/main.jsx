import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CollectionProvider } from './context/CollectionContext.jsx';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider><AuthProvider><CollectionProvider><App /></CollectionProvider></AuthProvider></LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
