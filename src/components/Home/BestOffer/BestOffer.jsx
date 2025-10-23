import React from 'react';
import img1 from '../../../assets/offer1.jpg';
import img2 from '../../../assets/offer2.jpg';
import img3 from '../../../assets/offer3.jpg';
import off from '../../../assets/20off.png';
import hotsale from '../../../assets/hotsale.png';
import { Link } from 'react-router';
import { motion } from 'framer-motion';

const BestOffer = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-2 mb-10">
      <div className="flex flex-col items-center justify-center mt-20 pb-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl font-bold bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-transparent bg-clip-text p-4"
        >
          Best Offer For You
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-lg"
        >
          Big fun, small prices – your best deals are here!
        </motion.p>
      </div>
      <div className="grid grid-cols-2 grid-rows-2 gap-10  lg:h-[800px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="col-span-2 lg:col-span-1 row-span-2 relative  rounded-2xl overflow-hidden h-[700px] lg:h-auto"
        >
          <div className=" h-full w-full">
            <img className="h-full w-full object-cover" src={img1} alt="" />
          </div>
          <div className="absolute top-0 right-0 h-44 w-44 md:h-64 md:w-64">
            <img className="h-full w-full" src={hotsale} alt="" />
          </div>
          <h1 className="absolute top-16 md:top-24 right-44 md:right-60 flex flex-col  items-center text-4xl font-bold text-rose-500 text-shadow-lg">
            <span className="text-4xl md:text-6xl">30% 🎉</span>{' '}
            <span> OFF</span>
          </h1>
          <div className="absolute bottom-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0)_100%)] p-4 space-y-4">
            <h1 className="text-4xl font-bold">Lego Classic Bricks</h1>
            <p className="text-white">
              Unleash your child’s creativity with the Lego Classic Bricks set!
              🧠✨ Packed with colorful, high-quality Lego pieces, this classic
              collection lets kids build anything they can imagine — from simple
              houses to incredible vehicles and animals. Perfect for young
              builders, it helps develop problem-solving skills, fine motor
              control, and creative thinking.
            </p>
            <div className="flex justify-center">
              <Link
                to="/toys/1"
                className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-2xl h-12 shadow-none border-none max-w-[200px] w-full"
              >
                View more
              </Link>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="col-span-2 lg:col-span-1 row-span-2 lg:row-span-1 relative rounded-2xl overflow-hidden h-[500px] lg:h-auto"
        >
          <div className="h-full w-full">
            <img
              className="h-full w-full object-cover object-top "
              src={img2}
              alt=""
            />
          </div>
          <div className="absolute top-2 right-2 w-32 md:w-64 lg:w-44 xl:w-64">
            <img src={off} alt="" />
          </div>
          <div className="absolute bottom-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0)_100%)] p-4 space-y-2">
            <h1 className="text-2xl font-bold">Nerf Elite Blaster</h1>
            <p className="text-white">
              Built for speed and accuracy, this blaster delivers
              high-performance foam dart action that keeps the fun going for
              hours. Whether it’s indoor target practice or outdoor team
              battles, the Nerf Elite Blaster ensures every shot hits with style
              and power.
            </p>
            <div className="flex justify-center">
              <Link
                to="/toys/4"
                className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-2xl h-10 shadow-none border-none max-w-[200px] w-full"
              >
                View more
              </Link>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="col-span-2 lg:col-span-1 row-span-2 lg:row-span-1 relative rounded-2xl overflow-hidden h-[500px] lg:h-auto"
        >
          <div className="h-full w-full">
            <img className="h-full w-full object-cover " src={img3} alt="" />
          </div>
          <div className="absolute top-0 left-5 md:left-24 w-56 md:w-64 lg:w-44 xl:w-56">
            <img src={off} alt="" />
          </div>
          <div className="absolute bottom-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0)_100%)] p-4 space-y-2">
            <h1 className="text-2xl font-bold">Melissa & Doug Wooden Puzzle</h1>
            <p className="text-white">
              Designed to spark curiosity and develop problem-solving skills,
              this beautifully crafted wooden puzzle helps kids recognize
              shapes, colors, and patterns while keeping their little hands
              busy.
            </p>
            <div className="flex justify-center">
              <Link
                to="/toys/5"
                className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-2xl h-10 shadow-none border-none max-w-[200px] w-full"
              >
                View more
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BestOffer;
