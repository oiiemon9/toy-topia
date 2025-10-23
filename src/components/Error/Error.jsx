import React from 'react';
import errorImg from '../../assets/errorImg.png';
import { Link } from 'react-router';

const Error = () => {
  return (
    <div className="py-5 min-h-screen">
      <div>
        <img src={errorImg} alt="" />
      </div>
      <div className="py-10 flex flex-col items-center gap-5">
        <h1 className="text-center text-4xl font-bold text-gray-600">
          Oops , Website Not Found
        </h1>
        <Link
          className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-2xl h-12 "
          to="/"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default Error;
