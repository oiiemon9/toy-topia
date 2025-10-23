import React from 'react';
import Countdown from 'react-countdown';
import { Link } from 'react-router';
import { motion } from 'framer-motion';

const UpTo50 = () => {
  const offerEndTime = new Date('2030-12-12T23:59:59').getTime();
  return (
    <div className="my-20 py-20 bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)]">
      <div className="max-w-[1440px] mx-auto px-2">
        <div className="flex flex-col-reverse md:flex-row gap-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex-1 flex justify-center items-center"
          >
            <div className="space-y-4">
              <p className="text-yellow-400 text-lg">Season Finale Sale</p>
              <h1 className="text-4xl font-bold text-white">
                Up To <span className="text-red-500">50%</span> Off
              </h1>
              <p className="max-w-[400px] text-white">
                A multi-story dollhouse with interactive features like lights,
                sounds, and a working elevator. Perfect for imaginative
                role-play.
              </p>
              <h6 className="text-lg text-white font-semibold m-0">
                Deal End in:
              </h6>
              <Countdown
                date={offerEndTime}
                renderer={({ days, hours, minutes, seconds, completed }) => {
                  if (completed) {
                    return (
                      <span className="text-2xl font-semibold text-red-500">
                        Offer Expired
                      </span>
                    );
                  } else {
                    return (
                      <div className="flex gap-2 text-3xl font-bold text-gray-800">
                        <div className="flex flex-col items-center">
                          <span className=" px-2 py-1 text-green-500">
                            {String(days).padStart(2, '0')}
                          </span>
                          <span className="text-xs text-white mt-1">Days</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className=" px-2 py-1 text-green-500">
                            {String(hours).padStart(2, '0')}
                          </span>
                          <span className="text-xs text-white mt-1">Hours</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className=" px-2 py-1 text-green-500">
                            {String(minutes).padStart(2, '0')}
                          </span>
                          <span className="text-xs text-white mt-1">
                            Minutes
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className=" px-2 py-1 text-green-500">
                            {String(seconds).padStart(2, '0')}
                          </span>
                          <span className="text-xs text-white mt-1">
                            Seconds
                          </span>
                        </div>
                      </div>
                    );
                  }
                }}
              />

              <Link
                to="/toys/3"
                className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-2xl h-10 shadow-none border-none max-w-[200px] w-full mt-5"
              >
                View more
              </Link>
            </div>
          </motion.div>
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: 'loop',
                  ease: 'easeInOut',
                }}
              >
                <img
                  className="drop-shadow-lg"
                  src="https://i.postimg.cc/x1J1hqgd/download-24-Photoroom.png"
                  alt=""
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpTo50;
