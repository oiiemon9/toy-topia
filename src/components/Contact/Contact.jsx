import React from 'react';
import { Link } from 'react-router';
import cardImg from '../../assets/cardImg.png';
import { toast } from 'react-toastify';

const Contact = () => {
  const handelContact = (e) => {
    e.preventDefault();
    toast.success('Successfully Submit');
    e.target.reset();
  };
  return (
    <div className="max-w-[1440px] mx-auto px-2">
      <title>Contact - Toy Topia</title>
      <div className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] mt-10 p-5 md:h-52 rounded-2xl flex flex-col justify-center overflow-hidden relative ">
        <div className="breadcrumbs text-sm ">
          <ul>
            <li className="text-white">
              <Link to="/">Home</Link>
            </li>
            <li className="text-gray-300">Contact</li>
          </ul>
        </div>
        <div className="z-20">
          <h4 className="text-4xl font-bold text-white  rounded w-fit">
            Contact
          </h4>
        </div>
        <div className="absolute right-0 h-full z-10">
          <img className="h-full" src={cardImg} alt="" />
        </div>
      </div>
      <div className="mt-10">
        <div>
          <h1 className="text-2xl font-bold">Contact Form</h1>
          <form onSubmit={handelContact} className="flex justify-center">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 max-w-2xl w-full">
              <legend className="fieldset-legend">Contact</legend>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="label">Name</label>
                  <input type="text" className="input" placeholder="Name" />
                </div>
                <div className="flex flex-col">
                  <label className="label">Email</label>
                  <input type="email" className="input" placeholder="Email" />
                </div>
                <div className="flex flex-col">
                  <label className="label">Subject</label>
                  <input type="text" className="input" placeholder="Subject" />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="label">Subject</label>
                <textarea
                  name=""
                  id=""
                  className="border rounded border-gray-400 h-52 bg-white"
                ></textarea>
              </div>

              <button className="btn btn-neutral mt-4">Submit</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
