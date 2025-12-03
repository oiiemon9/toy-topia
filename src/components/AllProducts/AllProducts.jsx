import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loading from '../Loading/Loading';
import Toy from '../Home/PopularToys/Toy';
import shopImg from '../../assets/Shop.png';

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setLoader(true);
    const dataLoad = async () => {
      try {
        const res = await fetch('/data.json');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoader(false);
      }
    };
    dataLoad();
  }, []);

  if (loader) {
    return <Loading></Loading>;
  }

  return (
    <div className="max-w-[1440px] mx-auto px-2">
      <title>Contact - Toy Topia</title>
      <div className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] mt-10 p-5 md:h-52 rounded-2xl flex flex-col justify-center overflow-hidden relative ">
        <div className="breadcrumbs text-sm ">
          <ul>
            <li className="text-white">
              <Link to="/">Home</Link>
            </li>
            <li className="text-gray-300">All Products</li>
          </ul>
        </div>
        <div className="z-20">
          <h4 className="text-4xl font-bold text-white  rounded w-fit">
            All Products
          </h4>
        </div>
        <div className="absolute right-0 h-full z-10">
          <img className="h-full" src={shopImg} alt="" />
        </div>
      </div>
      <div className="mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-10">
          {products.map((toy) => (
            <Toy toy={toy} key={toy.toyId}></Toy>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
