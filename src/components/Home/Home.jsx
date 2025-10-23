import React, { Suspense } from 'react';
import PopularToys from './PopularToys/PopularToys';
import Loading from '../Loading/Loading';
import Slider from './Slider/Slider';
import Category from './Category/Category';
import BestOffer from './BestOffer/BestOffer';
import UpTo50 from './UpTo50/UpTo50';
import Join from './Join/Join';

const toysData = fetch('/data.json').then((res) => res.json());
const toysDataPromises = fetch('/data.json').then((res) => res.json());

const Home = () => {
  return (
    <div>
      <Slider></Slider>
      <Suspense fallback={<Loading></Loading>}>
        <Category toysDataPromises={toysDataPromises}></Category>
      </Suspense>
      <Suspense fallback={<Loading></Loading>}>
        <PopularToys toysData={toysData}></PopularToys>
      </Suspense>
      <BestOffer></BestOffer>
      <UpTo50></UpTo50>
      <Join></Join>
    </div>
  );
};

export default Home;
