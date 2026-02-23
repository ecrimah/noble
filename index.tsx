import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css";
// Fix: Use PascalCase 'App.tsx' to resolve casing conflicts and standardize component naming
import App from './app.tsx';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<React.StrictMode><App /></React.StrictMode>);
