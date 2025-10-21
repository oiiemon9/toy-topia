import React from 'react';
import { Link } from 'react-router';

const Toy = ({ toy }) => {
  const { pictureURL, toyName, rating, availableQuantity, price, toyId } = toy;
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure className="w-full h-96 px-5 pt-5">
        <img
          src={pictureURL}
          className="w-full h-full object-contain"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{toyName}</h2>
        <p>{rating}</p>
        <p>{availableQuantity}</p>
        <p>{price}</p>

        <div className="card-actions justify-end">
          <Link to={`/toys/${toyId}`} className="btn btn-primary">
            View More...
          </Link>
        </div>
      </div>
    </div>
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
