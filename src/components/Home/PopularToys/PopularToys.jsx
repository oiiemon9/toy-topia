import React, { use } from 'react';
import Toy from './Toy';

const PopularToys = ({ toysData }) => {
  const data = use(toysData);

  return (
    <div className="max-w-[1440px] mx-auto px-2 mt-32">
      <div className="flex flex-col items-center justify-center ">
        <h2 className="text-4xl font-bold bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-transparent bg-clip-text p-4">
          Popular Toys
        </h2>
        <p className="text-lg">Top picks that every child will love!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-10">
        {data.map((toy) => (
          <Toy toy={toy} key={toy.toyId}></Toy>
        ))}
      </div>
    </div>
  );
};

export default PopularToys;
