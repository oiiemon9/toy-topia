import React, { use } from 'react';
import Toy from './Toy';
import { motion } from 'framer-motion';

const PopularToys = ({ toysData }) => {
  const data = use(toysData);

  return (
    <div className="max-w-[1440px] mx-auto px-2 mt-32">
      <div className="flex flex-col items-center justify-center ">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl font-bold bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-transparent bg-clip-text p-4"
        >
          Popular Toys
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-lg"
        >
          Top picks that every child will love!
        </motion.p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-10">
        {data.map((toy) => (
          <Toy toy={toy} key={toy.toyId}></Toy>
        ))}
      </div>
    </div>
  );
};

export default PopularToys;
