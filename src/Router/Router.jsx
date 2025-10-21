import { createBrowserRouter } from 'react-router';
import Root from '../layout/Root';
import Home from '../components/Home/Home';
import Contact from '../components/Contact/Contact';
import ToyInfo from '../components/ToyInfo/ToyInfo';
import Login from '../components/Authentication/Login/Login';
import Registration from '../components/Authentication/Registration/Registration';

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
      {
        path: '/toys/:id',
        Component: ToyInfo,
      },
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/registration',
        Component: Registration,
      },
    ],
  },
]);
