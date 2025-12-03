import { createBrowserRouter } from 'react-router';
import Root from '../layout/Root';
import Home from '../components/Home/Home';
import Contact from '../components/Contact/Contact';
import ToyInfo from '../components/ToyInfo/ToyInfo';
import Login from '../components/Authentication/Login/Login';
import Registration from '../components/Authentication/Registration/Registration';
import PasswordReset from '../components/Authentication/PasswordReset/PasswordReset';
import PriveteRoute from '../PrivateRoute/PriveteRoute';
import AddToCard from '../components/AddToCard/AddToCard';
import Profile from '../components/Profile/Profile';
import Error from '../components/Error/Error';
import Legal from '../components/Legal/Legal';
import AllProducts from '../components/AllProducts/AllProducts';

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
        path: '/card',
        element: (
          <PriveteRoute>
            <AddToCard></AddToCard>
          </PriveteRoute>
        ),
      },
      {
        path: '/profile',
        element: (
          <PriveteRoute>
            <Profile></Profile>
          </PriveteRoute>
        ),
      },
      {
        path: 'all-products',
        Component: AllProducts,
      },
      {
        path: '/toys/:id',
        element: <ToyInfo></ToyInfo>,
      },
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/registration',
        Component: Registration,
      },
      {
        path: '/password-reset',
        Component: PasswordReset,
      },
      {
        path: '/legal',
        Component: Legal,
      },
    ],
  },
  {
    path: '/*',
    element: <Error></Error>,
  },
  {
    path: '/toy-not-found',
    element: <Error />,
  },
]);
