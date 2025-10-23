import React, { use, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../../FirebaseContext/FirebaseContext';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import loginImg from '../../../assets/login.jpg';
import blackUser from '../../../assets/download (13).png';
import Loading from '../../Loading/Loading';

const Login = () => {
  const {
    registrationWithEmail,
    profileUpdate,
    setLoginUser,
    loginUser,
    googleLogin,
    loginEmail,
    setPasswordREmail,
    logout,
    authLoader,
  } = use(AuthContext);
  const emailRef = useRef();
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState('');
  const [show, setShow] = useState(false);
  const location = useLocation();

  const handelLoginWithGoogle = async () => {
    try {
      const result = await googleLogin();
      const userData = result.user;
      if (userData) {
        setLoginUser(userData);
        toast.success('login Successful');
        navigate(location.state || '/');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const handelLoginEmail = async (e) => {
    e.preventDefault();
    setLoader(true);
    setError('');
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const result = await loginEmail(email, password);
      const user = result.user;
      if (user) {
        setLoginUser(user);
        toast.success('login Successful');
        navigate(location.state || '/');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoader(false);
    }
  };
  const handelForget = () => {
    const email = emailRef;
    setPasswordREmail(email.current.value);
    navigate('/password-reset');
  };
  const handelSignOut = () => {
    logout()
      .then(() => toast.success('Sign-out successful.'))
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="bg-linear-to-bl from-blue-100">
      <title>Login - Toy Topia</title>
      <div className="max-w-[1440px] px-2  py-10 mx-auto">
        <div className="flex items-center flex-col-reverse md:flex-row gap-5">
          <div className="h-[600px] w-full flex-1">
            <img
              className="h-full w-full object-cover rounded-2xl"
              src={loginImg}
              alt=""
            />
          </div>

          <div className="flex-1 w-full">
            <div className="lg:max-w-lg lg:mx-auto ">
              {authLoader ? (
                <Loading></Loading>
              ) : loginUser ? (
                <div className="p-4 sm:p-7 flex flex-col items-center gap-2 bg-white rounded-2xl shadow-lg ">
                  <div className="w-20 h-20">
                    <img
                      className="h-full w-full rounded-full"
                      src={loginUser.photoURL || blackUser}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = blackUser;
                      }}
                      alt=""
                    />
                  </div>
                  <h2 className="text-xl font-bold">{loginUser.displayName}</h2>
                  <h2 className="">{loginUser?.email}</h2>
                  <button
                    onClick={handelSignOut}
                    className="btn bg-red-800 text-white"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <div className="p-4 sm:p-7 flex flex-col bg-white rounded-2xl shadow-lg ">
                  <div className="text-center">
                    <h1 className="block text-2xl font-bold text-gray-800">
                      Login
                    </h1>
                    <p className="mt-2 text-sm text-gray-600">
                      Dont’t Have An Account ?
                      <Link
                        to="/registration"
                        className="text-blue-600 decoration-2 hover:underline focus:outline-hidden focus:underline font-medium"
                      >
                        Register
                      </Link>
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      onClick={handelLoginWithGoogle}
                      className="btn bg-white text-black border-[#e5e5e5] w-full"
                    >
                      <svg
                        aria-label="Google logo"
                        width="16"
                        height="16"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <g>
                          <path d="m0 0H512V512H0" fill="#fff"></path>
                          <path
                            fill="#34a853"
                            d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                          ></path>
                          <path
                            fill="#4285f4"
                            d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                          ></path>
                          <path
                            fill="#fbbc02"
                            d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                          ></path>
                          <path
                            fill="#ea4335"
                            d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                          ></path>
                        </g>
                      </svg>
                      Login with Google
                    </button>

                    <div className="py-3 flex items-center text-xs text-gray-400 uppercase before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6">
                      Or
                    </div>

                    <form onSubmit={handelLoginEmail}>
                      <div className=" space-y-3">
                        <fieldset className="fieldset">
                          <label className="label">Email</label>
                          <input
                            type="email"
                            className="input w-full py-6"
                            placeholder="Email"
                            name="email"
                            ref={emailRef}
                            required
                          />
                          <label className="label">Password</label>
                          <div className="relative">
                            <input
                              type={show ? 'text' : 'password'}
                              className="input w-full p-6"
                              placeholder="Password"
                              name="password"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShow(!show)}
                              className="cursor-pointer absolute top-0 bottom-0 right-5 z-10"
                            >
                              {show ? (
                                <FaEyeSlash className="text-xl"></FaEyeSlash>
                              ) : (
                                <FaEye className="text-xl"></FaEye>
                              )}
                            </button>
                          </div>
                        </fieldset>
                      </div>
                      <div>
                        <button
                          onClick={handelForget}
                          className="link link-hover"
                          type="button"
                        >
                          Forgot password?
                        </button>
                      </div>

                      <div className="mt-5">
                        <button
                          type="submit"
                          className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
                        >
                          {loader && (
                            <span className="loading loading-spinner text-secondary"></span>
                          )}{' '}
                          Login
                        </button>
                      </div>
                    </form>
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
