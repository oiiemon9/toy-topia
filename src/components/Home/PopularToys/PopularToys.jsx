import React, { use } from 'react';
import Toy from './Toy';

const PopularToys = ({ toysData }) => {
  const data = use(toysData);

  return (
    <div className="max-w-[1440px] mx-auto px-2">
      <div className="grid grid-cols-3 gap-5">
        {data.map((toy) => (
          <Toy toy={toy} key={toy.toyId}></Toy>
        ))}
      </div>
    </div>
  );
};

export default PopularToys;
