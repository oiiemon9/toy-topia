import React, { Suspense, use } from 'react';
import { Link } from 'react-router';
import cardImg from '../../assets/cardImg.png';
import Loading from '../Loading/Loading';
import Card from './Card';

const dataPromises = fetch('/data.json').then((res) => res.json());

const AddToCard = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-2">
      <div className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] mt-10 p-5 md:h-52 rounded-2xl flex items-center overflow-hidden relative justify-around">
        <div className="breadcrumbs text-sm ">
          <ul>
            <li className="text-white">
              <Link to="/">Home</Link>
            </li>
            <li className="text-gray-300">Card</li>
          </ul>
        </div>
        <div className="z-20">
          <h4 className="text-xl font-bold text-white bg-black/50 px-5 py-2 rounded">
            My Card
          </h4>
        </div>
        <div className="absolute right-0 h-full z-10">
          <img className="h-full" src={cardImg} alt="" />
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
