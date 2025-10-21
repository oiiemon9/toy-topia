import React, { Suspense } from 'react';
import PopularToys from './PopularToys/PopularToys';
import Loading from '../Loading/Loading';

const toysData = fetch('/data.json').then((res) => res.json());

const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <Suspense fallback={<Loading></Loading>}>
        <PopularToys toysData={toysData}></PopularToys>
      </Suspense>
    </div>
  );
};

export default Home;
