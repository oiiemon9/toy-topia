import React, { use, useState } from 'react';
import { AuthContext } from '../../../FirebaseContext/FirebaseContext';
import { toast } from 'react-toastify';

const PasswordReset = () => {
  const { passwordREmail, forgetPassword } = use(AuthContext);
  const [message, setMessage] = useState('');

  const handelResetPassword = (e) => {
    e.preventDefault();
    setMessage('');
    const email = e.target.email.value;

    forgetPassword(email)
      .then(() => {
        setMessage('Please check you email');
        window.open('https://mail.google.com/', '_blank');
      })
      .catch((error) => console.log(error));
  };
  return (
    <div className="max-w-[1440px] px-2  py-10 mx-auto flex justify-center">
      <title>Password Reset - Toy Topia</title>
      <form onSubmit={handelResetPassword}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 shadow-2xl">
          <legend className="fieldset-legend">Forget password</legend>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            defaultValue={passwordREmail}
            name="email"
          />
          {message && <p className="text-green-600 text-base">{message}</p>}

          <button className="btn btn-neutral mt-4">Forget</button>
        </fieldset>
      </form>
    </div>
  );
};

export default PasswordReset;
