import {
  createBrowserRouter,
  Navigate,
} from 'react-router';

import MainLayout from '../pages/layouts/MainLayout';

import Dashboard from '../pages/Dashboard';
import Users from '../pages/Users';
import Products from '../pages/Products';
import Roles from '../pages/Roles';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'users',
        element: <Users />,
      },
      {
        path: 'products',
        element: <Products />,
      },
      {
        path: 'roles',
        element: <Roles />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;