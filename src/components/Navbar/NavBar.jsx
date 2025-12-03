import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../FirebaseContext/FirebaseContext';
import { toast } from 'react-toastify';

import blackProfile from '../../assets/download (13).png';
import toytopia from '../../assets/toytopia.png';

const NavBar = () => {
  const { loginUser, authLoader, logout } = use(AuthContext);

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${
              isActive &&
              'bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white'
            } `
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/all-products"
          className={({ isActive }) =>
            `${
              isActive &&
              'bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white'
            } `
          }
        >
          All Products
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `${
              isActive &&
              'bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white'
            } `
          }
        >
          Contact
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/card"
          className={({ isActive }) =>
            `${
              isActive &&
              'bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white'
            } `
          }
        >
          Card
        </NavLink>
      </li>
      {loginUser && (
        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `${
                isActive &&
                'bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white'
              } `
            }
          >
            My Profile
          </NavLink>
        </li>
      )}
    </>
  );

  const handelSignOut = () => {
    logout()
      .then(() => toast.success('Sign-out successful.'))
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="bg-base-100 shadow-sm ">
      <div className="navbar  max-w-[1440px] mx-auto px-2 h-20">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {' '}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{' '}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[50] mt-3 w-52 p-2 shadow gap-2"
            >
              {navLinks}
            </ul>
          </div>
          <Link to="/" className="h-20">
            <img className="w-full h-full" src={toytopia} alt="" />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">{navLinks}</ul>
        </div>
        <div className="navbar-end">
          {authLoader ? (
            ''
          ) : (
            <div className="flex items-center">
              {loginUser ? (
                <div className="flex items-center gap-5">
                  <Link
                    to="/profile"
                    className="w-16 h-16 tooltip tooltip-bottom bg-gray-100 rounded-full p-1  border border-gray-200 hover:bg-gray-200 hover:border-gray-300"
                    data-tip={loginUser?.displayName && loginUser?.displayName}
                  >
                    <img
                      className="h-full w-full rounded-full object-cover cursor-pointer"
                      src={loginUser?.photoURL || blackProfile}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = blackProfile;
                      }}
                    />
                  </Link>
                  <button
                    onClick={handelSignOut}
                    className="btn bg-red-800 text-white"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <Link
                  to="login"
                  className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white"
                >
                  Login
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
