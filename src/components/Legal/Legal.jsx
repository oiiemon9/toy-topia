import React from 'react';

const Legal = () => {
  return (
    <div className="max-w-4xl mx-auto px-2 my-10 space-y-10">
      <h1 className="text-4xl font-bold bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-transparent bg-clip-text text-center mb-6 py-2">
        ToyTopia - Legal Information
      </h1>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">
          Terms and Conditions
        </h2>
        <p className="text-gray-600">
          Welcome to ToyTopia! By accessing our website, you agree to comply
          with and be bound by the following terms and conditions. Please read
          them carefully.
        </p>
        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>All toys listed on ToyTopia are intended for children.</li>
          <li>
            Prices and availability of products are subject to change without
            notice.
          </li>
          <li>
            Users must provide accurate information while registering or
            purchasing toys.
          </li>
          <li>
            ToyTopia is not responsible for any damages caused by improper use
            of toys.
          </li>
          <li>All purchases are subject to our refund and return policy.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Privacy Policy</h2>
        <p className="text-gray-600">
          At ToyTopia, we value your privacy and are committed to protecting
          your personal information. By using our website, you agree to the
          collection and use of information in accordance with this policy.
        </p>
        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>
            We collect personal information like name, email, and address for
            order processing.
          </li>
          <li>
            We do not share your personal data with third parties without your
            consent.
          </li>
          <li>
            Cookies may be used to improve user experience and website
            functionality.
          </li>
          <li>
            Users can request to view or delete their personal information at
            any time.
          </li>
          <li>
            We implement security measures to protect your data from
            unauthorized access.
          </li>
        </ul>
      </div>

      <p className="text-center text-gray-500 mt-10">
        © {new Date().getFullYear()} ToyTopia. All rights reserved.
      </p>
    </div>
  );
};

export default Legal;
