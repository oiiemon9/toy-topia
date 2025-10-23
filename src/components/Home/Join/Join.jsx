import React from 'react';
import { motion } from 'framer-motion';

const Join = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-2">
      <div className=" p-2 bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] rounded-2xl py-10 flex flex-col justify-center items-center gap-5 my-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-white text-2xl md:text-4xl font-bold"
        >
          Join For Best Offers
        </motion.h1>

        <p className="text-white/50 max-w-[300px] text-center">
          Subscribe now and enjoy special deals, flash sales, and top discounts
          every week.
        </p>
        <div className="bg-white px-4 ps-10 flex rounded-full max-w-96">
          <input
            type="email"
            className="w-full h-14 focus:outline-none placeholder:text-gray-400 "
            placeholder="Email"
          />
          <button className='className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white px-10 my-2 rounded-full'>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Join;
