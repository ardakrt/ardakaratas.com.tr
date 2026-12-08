import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import './melek.css';
import MelekApp from './MelekApp';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <MelekApp />
  </React.StrictMode>
);
