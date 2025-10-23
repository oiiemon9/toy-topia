import React, { Suspense, use } from 'react';
import { Link } from 'react-router';
import cardImg from '../../assets/cardImg.png';
import Loading from '../Loading/Loading';
import Card from './Card';

const dataPromises = fetch('/data.json').then((res) => res.json());

const AddToCard = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-2">
      <title>My Card - Toy Topia</title>
      <div className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] mt-10 p-5 md:h-52 rounded-2xl flex flex-col justify-center overflow-hidden relative ">
        <div className="breadcrumbs text-sm ">
          <ul>
            <li className="text-white">
              <Link to="/">Home</Link>
            </li>
            <li className="text-gray-300">Card</li>
          </ul>
        </div>
        <div className="z-20">
          <h4 className="text-4xl font-bold text-white  rounded w-fit">
            My Card
          </h4>
        </div>
        <div className="absolute right-0 h-full z-10">
          <img
            className="h-full"
            src="https://i.postimg.cc/C5ZVwLr5/5818494.png"
            alt=""
          />
        </div>
      </div>
      <div>
        <Suspense fallback={<Loading></Loading>}>
          <Card dataPromises={dataPromises}></Card>
        </Suspense>
      </div>
    </div>
  );
};

export default AddToCard;
