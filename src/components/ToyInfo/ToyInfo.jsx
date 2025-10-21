import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import Loading from '../Loading/Loading';

const ToyInfo = () => {
  const { id } = useParams();
  const [toy, setToy] = useState('');
  const [loader, setLoader] = useState(false);
  useEffect(() => {
    setLoader(true);
    const dataLoad = async () => {
      try {
        const dataFetch = await fetch('/data.json');
        const dataJson = await dataFetch.json();
        const currentData = dataJson.find(
          (res) => parseInt(res.toyId) === parseInt(id)
        );
        if (currentData) {
          setToy(currentData);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoader(false);
      }
    };
    return () => dataLoad();
  }, []);
  return (
    <div className="max-w-[1440px] mx-auto px-2 my-10">
      {loader ? (
        <Loading></Loading>
      ) : (
        toy && (
          <div className="flex items-center gap-10">
            <div className="flex-1">
              <div className="h-[500px] border border-gray-200 rounded-2xl overflow-hidden">
                <img
                  className="h-full w-full object-contain bg-white "
                  src={toy.pictureURL}
                  alt=""
                />
              </div>
            </div>
            <div className="flex-1">
              <h1>{toy.toyName}</h1>
              <p>{toy.sellerName}</p>
              <p>{toy.sellerEmail}</p>
              <p>{toy.price}</p>
              <p>{toy.rating}</p>
              <p>{toy.availableQuantity}</p>
              <p>{toy.description}</p>
              <p>{toy.subCategory}</p>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default ToyInfo;

//   {
//     "toyId": 1,
//     "toyName": "Lego Classic Bricks",
//     "sellerName": "Toys R Us Local",
//     "sellerEmail": "contact@toysruslocal.com",
//     "price": 49.99,
//     "rating": 4.7,
//     "availableQuantity": 75,
//     "description": "A timeless set of colorful Lego bricks that encourages creativity and problem-solving. Kids can build anything they imagine, from houses to vehicles.",
//     "pictureURL": "https://i.ibb.co.com/s9fTJsrY/download-1.png",
//     "subCategory": "Building Blocks"
//   },
