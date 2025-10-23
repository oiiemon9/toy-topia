import React from 'react';
import toytopia from '../../assets/toytopia.png';
import { Link } from 'react-router';
import { MdOutlineEmail } from 'react-icons/md';
import { IoCall } from 'react-icons/io5';
import {
  FaFacebook,
  FaInstagramSquare,
  FaRegClock,
  FaTimes,
  FaTwitter,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <div>
      <footer className=" bg-black py-20">
        <div className="max-w-[1440px] mx-auto px-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <div>
              <div className="h-20">
                <img className="h-full" src={toytopia} alt="" />
              </div>
              <p className="text-white/80 text-sm ">
                ToyTopia is your trusted destination for premium kids’ toys.
                From educational sets to fun collectibles – we offer toys that
                inspire imagination and learning. Shop safely, play happily, and
                build beautiful memories with ToyTopia!
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Link</h4>
              <ul className="mt-4 text-white/80 space-y-2">
                <li>
                  <Link
                    to="/"
                    className="hover:underline hover:text-blue-600 transition-colors duration-300"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:underline hover:text-blue-600 transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    to="/card"
                    className="hover:underline hover:text-blue-600 transition-colors duration-300"
                  >
                    My Card
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="hover:underline hover:text-blue-600 transition-colors duration-300"
                  >
                    Profile
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Legal</h4>
              <ul className="mt-4 text-white/80 space-y-2">
                <li>
                  <Link
                    to="/legal"
                    className="hover:underline hover:text-blue-600 transition-colors duration-300"
                  >
                    Terms and conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/legal"
                    className="hover:underline hover:text-blue-600 transition-colors duration-300"
                  >
                    privacy policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Customer Support</h4>
              <ul className="mt-4 text-white/80 space-y-2">
                <li className="flex items-center gap-2">
                  <MdOutlineEmail className="text-2xl" /> oiiemon9@gmail.com
                </li>
                <li className="flex items-center gap-2">
                  <IoCall className="text-2xl" /> 01866666666
                </li>
                <li className="flex items-center gap-2">
                  <FaRegClock className="text-2xl" /> Available: Sun–Thu, 9 AM –
                  8 PM
                </li>
              </ul>
              <h4 className="text-lg font-bold text-white mt-5">Follow Us</h4>
              <div className="flex gap-4 mt-2">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  className="text-white"
                  title="facebook"
                >
                  <FaFacebook className="w-8 h-8" />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  className="text-white"
                  title="instagram"
                >
                  <FaInstagramSquare className="w-8 h-8" />
                </a>
                <a
                  href="https://x.com/"
                  target="_blank"
                  className="text-white"
                  title="x"
                >
                  <FaTwitter className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="footer sm:footer-horizontal footer-center bg-gray-800 text-base-content p-4">
        <div>
          <p className="text-white/80">
            Copyright © {new Date().getFullYear()} - All right reserved by
            ToyTopia
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
