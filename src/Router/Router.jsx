import { createBrowserRouter } from 'react-router';
import Root from '../layout/Root';
import Home from '../components/Home/Home';
import Contact from '../components/Contact/Contact';

export const Router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/contact',
        Component: Contact,
      },
    ],
  },
]);
