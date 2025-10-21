import React from 'react';

const Loading = () => {
  return (
    <div className="max-w-[1440px] mx-auto flex justify-center">
      <h2 className="my-10 text-4xl font-bold">
        ToyToia{' '}
        <span className="loading loading-spinner text-primary  w-9"></span>
      </h2>
    </div>
  );
};

export default Loading;
