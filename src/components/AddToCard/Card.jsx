import React, { use, useEffect, useState } from 'react';
import { CardDataContext } from '../../CardContext/CardContext';
import { FaStar } from 'react-icons/fa';
import { MdOutlineDeleteForever } from 'react-icons/md';

const Card = ({ dataPromises }) => {
  const { toyId, setToyId } = use(CardDataContext);
  const data = use(dataPromises);
  const [cardData, setCardData] = useState([]);

  const handelDelete = (id) => {
    const remainingData = cardData.filter(
      (res) => parseInt(res.toyId) !== parseInt(id)
    );
    setCardData(remainingData);
    const remainingId = toyId.filter((res) => parseInt(res) !== parseInt(id));
    setToyId(remainingId);
  };

  useEffect(() => {
    const filteredToys = toyId.map((id) =>
      data.find((toy) => parseInt(toy.toyId) === parseInt(id))
    );
    setCardData(filteredToys);
  }, []);

  return (
    <div className="mt-10">
      <h4 className="text-2xl font-bold">({cardData.length}) Toy Found</h4>
      <div className="mt-5 mb-10 space-y-5">
        {!cardData.length > 0 && (
          <h3 className="text-center py-10 text-2xl font-bold text-gray-400">
            Toy Not Found
          </h3>
        )}
        {cardData.map((res) => (
          <div className="bg-white p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20">
                <img
                  className="h-full w-full object-contain"
                  src={res.pictureURL}
                  alt=""
                />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold">{res.toyName}</h4>
                <p className="flex items-center">
                  <FaStar className="text-yellow-500"></FaStar> ({res.rating})
                </p>
              </div>
            </div>
            <button
              onClick={() => handelDelete(res.toyId)}
              className="cursor-pointer hover:text-red-800"
            >
              <MdOutlineDeleteForever className="text-4xl" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
