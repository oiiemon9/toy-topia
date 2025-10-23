import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import img1 from '../../../assets/img1.jpg';
import img2 from '../../../assets/img2.jpg';
import img3 from '../../../assets/img3.jpg';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';

const Slider = () => {
  return (
    <Swiper
      effect={'fade'}
      speed={1500}
      loop={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      modules={[Autoplay, EffectFade, Navigation, Pagination]}
      className="mySwiper"
    >
      <SwiperSlide>
        <div
          className="h-[300px] md:h-[500px] lg:h-[90vh] bg-center bg-cover bg-no-repeat bg-black/40"
          style={{
            backgroundImage: `url(${img1})`,
            backgroundBlendMode: 'overlay',
          }}
        >
          <div className="max-w-[1440px] mx-auto px-2 h-full">
            <div className=" flex justify-center items-center h-full flex-col gap-5">
              <h1 className="text-2xl md:text-6xl font-bold text-white text-shadow-lg/30">
                Discover the Magic of Play!
              </h1>
              <p className="text-white max-w-3xl text-center ">
                Turn every moment into a joyful adventure! Explore a world full
                of colorful, safe, and exciting toys that spark happiness and
                imagination in every child.
              </p>
              <button className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white shadow-none border-none rounded-2xl text-xl">
                Shop now 🎁
              </button>
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div
          className="h-[300px] md:h-[500px] lg:h-[90vh] bg-center bg-cover bg-no-repeat bg-black/40"
          style={{
            backgroundImage: `url(${img2})`,
            backgroundBlendMode: 'overlay',
          }}
        >
          <div className="max-w-[1440px] mx-auto px-2 h-full">
            <div className=" flex justify-center items-center h-full flex-col gap-5">
              <h1 className="text-2xl md:text-6xl font-bold text-white text-shadow-lg/30">
                Top Trending Toys of the Year!
              </h1>
              <p className="text-white max-w-3xl text-center ">
                From action-packed cars to adorable dolls — find the toys that
                every kid is talking about! These trending favorites are selling
                fast, so grab yours before it’s gone!
              </p>
              <button className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white shadow-none border-none rounded-2xl text-xl">
                Explore Collection 🚀
              </button>
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div
          className="h-[300px] md:h-[500px] lg:h-[90vh] bg-center bg-cover bg-no-repeat bg-black/40"
          style={{
            backgroundImage: `url(${img3})`,
            backgroundBlendMode: 'overlay',
          }}
        >
          <div className="max-w-[1440px] mx-auto px-2 h-full">
            <div className=" flex justify-center items-center h-full flex-col gap-5">
              <h1 className="text-2xl md:text-6xl font-bold text-white text-shadow-lg/30">
                Learning is Fun!
              </h1>
              <p className="text-white max-w-3xl text-center ">
                Make learning exciting and playful! Our educational toys help
                your child grow smarter, more creative, and full of wonder —
                because every game can be a lesson in fun.
              </p>
              <button className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white shadow-none border-none rounded-2xl text-xl">
                Shop now 🎁
              </button>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Slider;
