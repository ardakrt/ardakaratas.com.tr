import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const MelekApp = lazy(() => import('./melek/MelekApp'));

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const isMelekRoute =
  typeof window !== 'undefined' &&
  window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/melek';

if (isMelekRoute) {
  document.title = 'M 💜';
  document.documentElement.style.backgroundColor = '#11071C';
  document.body.style.backgroundColor = '#11071C';
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {isMelekRoute ? (
      <Suspense fallback={<div className="min-h-dvh w-full bg-[#11071C]" />}>
        <MelekApp />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
