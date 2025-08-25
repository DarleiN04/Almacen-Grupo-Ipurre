import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import MaterialsPage from './pages/MaterialsPage';
import WorksPage from './pages/WorksPage';
import MovementsPage from './pages/MovementsPage';
import StockPage from './pages/StockPage';
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <StockPage /> },
      { path: '/materials', element: <MaterialsPage /> },
      { path: '/works', element: <WorksPage /> },
      { path: '/movements', element: <MovementsPage /> },
      { path: '/stock', element: <StockPage /> }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
