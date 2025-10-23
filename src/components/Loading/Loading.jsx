import React from 'react';
import toytopia from '../../assets/toytopia.png';

const Loading = () => {
  return (
    <div className="max-w-[1440px] mx-auto flex justify-center">
      <div className="my-10 flex">
        <div className="h-20">
          <img className="h-full" src={toytopia} alt="" />
        </div>
        <span className="loading loading-spinner text-primary  w-9"></span>
      </div>
    </div>
  );
};

export default Loading;
