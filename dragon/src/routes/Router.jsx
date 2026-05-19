import { createBrowserRouter } from 'react-router-dom';
import House from '../layouts/House';
import CategoryNews from '../pages/CategoryNews';
import Home from '../pages/Home';

const router = createBrowserRouter([
  {
    path: '/',
    element: <House></House>,
    children: [
      {
        path: '',
        element: <Home></Home>,
      },
      {
        path: '/category/:id',
        element: <CategoryNews></CategoryNews>,
        loader: async () => fetch('/news.json').then((res) => res.json()),
      },
    ],
  },
  {
    path: '/auth',
    element: <h2>Authentication Layout</h2>,
  },
  {
    path: '/news',
    element: <h2>News Layout</h2>,
  },
  {
    path: '/*',
    element: <h2>Error 404</h2>,
  },
]);

export default router;
