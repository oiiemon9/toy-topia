import React, { use, useEffect, useState } from 'react';
import {
  Link,
  Navigate,
  useLoaderData,
  useNavigate,
  useParams,
} from 'react-router';
import Loading from '../Loading/Loading';
import { Rating } from '@smastrom/react-rating';
import '@smastrom/react-rating/style.css';
import { toast } from 'react-toastify';
import blackimg from '../../assets/download (13).png';
import { CardDataContext } from '../../CardContext/CardContext';
import { TbListDetails } from 'react-icons/tb';

const ToyInfo = () => {
  const { id } = useParams();
  const [relatedId, setRelatedId] = useState();
  const [toy, setToy] = useState('');
  const [toy3, setToy3] = useState();
  const [found, setFound] = useState('');
  const [loader, setLoader] = useState(false);
  const [rating, setRating] = useState();
  const [review, setReview] = useState([]);
  const { toyId, setToyId } = use(CardDataContext);
  const [offerPrice, setOfferPrice] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    setLoader(true);
    const dataLoad = async () => {
      try {
        const dataFetch = await fetch('/data.json');
        const dataJson = await dataFetch.json();
        if (dataJson) {
          const data3 = dataJson.filter((res) => res.toyId < 4);
          setToy3(data3);
        }

        const currentData = dataJson.find(
          (res) => parseInt(res.toyId) === parseInt(id)
        );
        if (currentData) {
          setToy(currentData);
        } else {
          setFound('notFound');
        }
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoader(false);
      }
    };

    dataLoad();

    return;
  }, []);

  if (toy) {
    document.title = `${toy?.toyName} - Toy Topia`;
  }

  if (toy && !offerPrice) {
    const discountPrice = (toy.price * toy.discount) / 100;
    const newPrice = toy.price - discountPrice;
    setOfferPrice(newPrice.toFixed(2));
  }

  const handelRating = (e) => {
    e.preventDefault();
    const form = e.target;
    const context = form.feedback.value;
    const name = form.name.value;
    const email = form.email.value;
    const ratingObj = {
      name: name,
      email: email,
      feedback: context,
      rating: rating,
    };
    const newArray = [...review, ratingObj];
    setReview(newArray);
    toast.success('Your feedback successful');
    form.reset();
    setRating(0);
  };
  const handelAddCard = () => {
    const added = toyId.some((tid) => parseInt(tid) === parseInt(id));
    if (added) {
      toast.error('Already Added');
      return;
    }
    const newIdArray = [...toyId, toy.toyId];
    setToyId(newIdArray);
    toast.success(`${toy.toyName} add to card`);
  };

  if (loader) {
    return <Loading></Loading>;
  }
  if (found === 'notFound') {
    return <Navigate to="/toy-not-found"></Navigate>;
  }

  return (
    <div className="max-w-[1440px] mx-auto px-2 my-10">
      {toy ? (
        <div>
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1">
              <div className="h-[500px] border border-gray-200 rounded-2xl overflow-hidden">
                <img
                  className="h-full w-full object-contain bg-white "
                  src={toy.pictureURL}
                  alt=""
                />
              </div>
            </div>
            <div className="flex-1 space-y-5">
              <h1 className="text-4xl font-bold">{toy?.toyName}</h1>
              <p>
                {' '}
                <span className="text-lg font-semibold">Description:</span>{' '}
                {toy?.description}
              </p>

              <div className="flex flex-col-reverse md:flex-row gap-2 lg:gap-10">
                <div>
                  <p>
                    {' '}
                    <span className="text-lg font-semibold">
                      Available:{' '}
                    </span>{' '}
                    {toy?.availableQuantity}
                  </p>
                  <div className="flex items-center gap-2">
                    {' '}
                    <Rating
                      style={{ maxWidth: 120 }}
                      value={toy?.rating}
                      readOnly
                    />{' '}
                    <p>
                      {' '}
                      ({toy?.rating}){' '}
                      <span className="hidden md:flex">Rating</span>
                    </p>
                  </div>
                  <div className="badge badge-soft badge-primary">
                    {toy?.subCategory}
                  </div>
                </div>
                <div className="divider divider-horizontal hidden md:flex"></div>
                <div>
                  <span className="text-lg font-semibold">Seller info: </span>{' '}
                  <p className="text-green-600">{toy?.sellerName}</p>
                  <p>Email: {toy?.sellerEmail}</p>
                </div>
              </div>

              {toy.discount ? (
                <div className="flex  gap-2">
                  <div>
                    <p className="text-lg text-gray-400 font-bold line-through w-fit">
                      ${toy?.price}
                    </p>
                  </div>
                  <p className="text-4xl font-bold">${offerPrice}</p>
                </div>
              ) : (
                <p className="text-4xl font-semibold">${toy?.price}</p>
              )}

              <div>
                <button
                  onClick={handelAddCard}
                  className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-lg text-white max-w-40 w-full"
                >
                  Add To Card
                </button>
              </div>
            </div>
          </div>
          <div className="divider my-10"></div>
          <div className="grid grid-cols-4 gap-5">
            <div className="col-span-4 lg:col-span-3">
              <div>
                {review.length ? (
                  <div>
                    <h4 className="text-2xl font-bold">
                      Total Review ({review.length})
                    </h4>
                    {review.map((res, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl border border-gray-200 p-4 mt-5"
                      >
                        <div className="flex gap-2">
                          <div className="h-12 w-12 ">
                            <img
                              className="h-full w-full rounded-full"
                              src={blackimg}
                              alt=""
                            />
                          </div>
                          <div>
                            <p className="font-bold"> {res?.name}</p>
                            <p className="text-gray-500"> {res?.email}</p>
                          </div>
                        </div>
                        <div className="mt-2">
                          <Rating
                            style={{ maxWidth: 150 }}
                            value={res?.rating}
                            readOnly
                          />
                          <p className="text-gray-600">{res?.feedback}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  ''
                )}
              </div>
              <div>
                <form onSubmit={handelRating}>
                  <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Review</legend>

                    <label className="label">Name</label>
                    <input
                      type="text"
                      className="input"
                      name="name"
                      placeholder="Name"
                      required
                    />
                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input"
                      placeholder="Email"
                      name="email"
                      required
                    />
                    <label className="label">Rating</label>
                    <Rating
                      style={{ maxWidth: 180 }}
                      value={rating}
                      onChange={setRating}
                    />

                    <label className="label">feedback</label>
                    <textarea
                      name="feedback"
                      className="w-full h-32 md:h-40 p-2 border border-gray-300 rounded-lg resize-none"
                    />

                    <button className="btn btn-neutral mt-4">Try Now</button>
                  </fieldset>
                </form>
              </div>
            </div>
            <div className="col-span-4 lg:col-span-1">
              <h4 className="text-xl font-bold">Related Product</h4>

              <div className="space-y-5 mt-5">
                {toy3.map((related, i) => (
                  <div key={i} className="card bg-base-100 shadow-sm relative">
                    <figure className="w-full h-64 px-5 pt-5">
                      <img
                        src={related.pictureURL}
                        className="w-full h-full object-contain"
                        alt="Shoes"
                      />
                    </figure>
                    <div className="card-body">
                      <h2 className="card-title text-xl">{related.toyName}</h2>
                      <div className="flex items-center">
                        <Rating
                          style={{ maxWidth: 130 }}
                          value={related.rating}
                          readOnly
                        />
                        <p>({related.rating})</p>
                      </div>
                      <div className="badge badge-soft badge-primary">
                        Available Q: {related.availableQuantity}
                      </div>

                      {related.discount ? (
                        <div className="flex  gap-2">
                          <div>
                            <p className="text-lg text-gray-400 font-bold line-through w-fit">
                              ${related.price}
                            </p>
                          </div>
                          <p className="text-2xl font-bold">
                            ${related.offerPrice}
                          </p>
                        </div>
                      ) : (
                        <p className="text-2xl font-bold">${related.price}</p>
                      )}

                      {/* <div className="card-actions justify-end">
                        <button
                          onClick={() => handelRelated(related.toyId)}
                          // to={`/toys/${related.toyId}`}
                          className="btn bg-[linear-gradient(160deg,rgba(84,207,104,1)_0%,rgba(0,130,122,1)_100%)] text-white rounded-2xl h-12 "
                        >
                          <TbListDetails className="text-2xl" /> View More
                        </button>
                      </div> */}
                    </div>
                    {related.discount ? (
                      <p className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-white font-semibold  px-4 py-1 rounded-s-full absolute right-0 top-5 shadow-lg">
                        {related.discount} OFF 🎉
                      </p>
                    ) : (
                      ''
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        ''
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
