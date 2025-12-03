import { Rating } from '@smastrom/react-rating';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import '@smastrom/react-rating/style.css';
import { TbListDetails } from 'react-icons/tb';
import { motion } from 'framer-motion';

const Toy = ({ toy }) => {
  const {
    pictureURL,
    toyName,
    rating,
    availableQuantity,
    price,
    toyId,
    discount,
  } = toy;
  const [offerPrice, setOfferPrice] = useState();

  useEffect(() => {
    const discountPrice = (price * discount) / 100;
    const newPrice = price - discountPrice;
    setOfferPrice(newPrice.toFixed(2));
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      viewport={{ once: true, amount: 0.3 }}
      className="card bg-base-100 shadow-sm relative"
    >
      <figure className="w-full h-72 px-5 pt-5">
        <img
          src={pictureURL}
          className="w-full h-full object-contain"
          alt="Shoes"
        />
      </figure>
      <div className="card-body justify-between">
        <h2 className="card-title text-xl">{toyName}</h2>
        <div className="flex items-center">
          <Rating style={{ maxWidth: 130 }} value={rating} readOnly />
          <p>({rating})</p>
        </div>
        <div className="badge badge-soft badge-primary">
          Available Q: {availableQuantity}
        </div>

        {discount ? (
          <div className="flex  gap-2">
            <div>
              <p className="text-lg text-gray-400 font-bold line-through w-fit">
                ${price}
              </p>
            </div>
            <p className="text-2xl font-bold">${offerPrice}</p>
          </div>
        ) : (
          <p className="text-2xl font-bold">${price}</p>
        )}

        <div className="card-actions justify-end">
          <Link
            to={`/toys/${toyId}`}
            className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-full h-12 "
          >
            <TbListDetails className="text-2xl" /> View More
          </Link>
        </div>
      </div>
      {discount ? (
        <p className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-white font-semibold  px-4 py-1 rounded-s-full absolute right-0 top-5 shadow-lg">
          {discount} OFF 🎉
        </p>
      ) : (
        ''
      )}
    </motion.div>
  );
};

export default Toy;

// {
//     "toyId": 10,
//     "toyName": "Paw Patrol Rescue Vehicles",
//     "sellerName": "ToyTrove",
//     "sellerEmail": "sales@toytrove.com",
//     "price": 44.99,
//     "rating": 4.7,
//     "availableQuantity": 65,
//     "description": "A set of Paw Patrol-themed vehicles with action figures for adventurous rescue missions. Great for imaginative play.",
//     "pictureURL": "https://i.ibb.co.com/Xk6CYH71/download-12.png",
//     "subCategory": "Action Figures"
// }
