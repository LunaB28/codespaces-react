import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { SiteRoutes } from './pages';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SiteRoutes />
  </React.StrictMode>
);

reportWebVitals();
