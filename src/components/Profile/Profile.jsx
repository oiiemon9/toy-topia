import React, { use, useState } from 'react';
import { AuthContext } from '../../FirebaseContext/FirebaseContext';
import { toast } from 'react-toastify';
import blackProfile from '../../assets/download (13).png';
import { Link } from 'react-router';

const Profile = () => {
  const { loginUser, setLoginUser, profileUpdate, logout } = use(AuthContext);
  const [edit, setEdit] = useState(true);
  const { photoURL, displayName, email } = loginUser;

  const handelEdit = () => {
    setEdit(!edit);
  };

  const handelUpade = (e) => {
    e.preventDefault();
    const form = e.target;

    const displayName = form.name.value;
    const photoURL = form.photo.value;

    const info = {
      displayName,
      photoURL,
    };
    profileUpdate(info)
      .then(() => {
        setLoginUser({
          ...loginUser,
          displayName: info.displayName,
          photoURL: info.photoURL,
        });
        toast.success('Profile update successful');
        setEdit(true);
      })
      .catch((error) => console.log(error));
  };
  const handelSignOut = () => {
    logout()
      .then(() => toast.success('Sign-out successful.'))
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="max-w-[1440px] px-2  py-10 mx-auto">
      <title>Profile - Toy Topia</title>
      <div className="flex justify-center">
        <div className="bg-white rounded-2xl border border-gray-300 max-w-3xl w-full overflow-hidden pb-10">
          <div className="flex flex-col items-center gap-2">
            <div className="relative flex w-full justify-center items-center min-h-64 px-2">
              <div className="z-10 flex flex-col md:flex-row items-center gap-5 mt-2">
                <div className="w-24 h-24 md:w-28 md:h-28 p-2 bg-gray-200 rounded">
                  <img
                    className="h-full w-full object-contain rounded"
                    src={photoURL || blackProfile}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = blackProfile;
                    }}
                  />
                </div>
                <div className="  md:space-y-10 text-center">
                  <div className="md:text-white">
                    <h2 className="text-xl font-bold">{displayName}</h2>
                    <h2 className="">Email: {email || 'null'}</h2>
                  </div>
                  <div>
                    <h2 className="">Phone: 0185556554 </h2>
                    <h2 className="">Gender: Male </h2>
                    <h2 className="">Address: 152/2, Dhaka | bangladesh </h2>
                  </div>
                </div>
              </div>
              <div className="bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] h-32 w-full absolute top-0"></div>
            </div>

            <div className="divider"></div>

            <div>
              <button
                onClick={handelEdit}
                className="btn w-fit bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-white"
              >
                Edit profile
              </button>
              <Link
                to="/password-reset"
                className="btn w-fit bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-white"
              >
                Password reset
              </Link>
              <button
                onClick={handelSignOut}
                className="btn w-fit bg-red-800 text-white"
              >
                Log out
              </button>
            </div>
            <div className="">
              <form onSubmit={handelUpade}>
                <fieldset
                  disabled={edit}
                  className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
                >
                  <label className="label">Name</label>
                  <input
                    type="text"
                    className="input disabled:placeholder:text-gray-400"
                    placeholder="Name"
                    defaultValue={displayName}
                    name="name"
                  />

                  <label className="label">Photo</label>
                  <input
                    type="text"
                    className="input disabled:placeholder:text-gray-400"
                    placeholder="Photo Url"
                    defaultValue={photoURL}
                    name="photo"
                  />

                  <button className="btn btn-neutral mt-4">Update</button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

// {
//     "uid": "jeNNot4bcSQMQwpXJdUiowOqV9R2",
//     "emailVerified": false,
//     "displayName": "Emon Mollah",
//     "isAnonymous": false,
//     "photoURL": "https://lh3.googleusercontent.com/a/ACg8ocLjBpnscSsFVqV7zY3Q3oEwFHd-KavZMTy5UJ8QZ6VcIwzMzMGt=s96-c",
//     "providerData": [
//         {
//             "providerId": "google.com",
//             "uid": "102384729239234156985",
//             "displayName": "Emon Mollah",
//             "email": null,
//             "phoneNumber": null,
//             "photoURL": "https://lh3.googleusercontent.com/a/ACg8ocLjBpnscSsFVqV7zY3Q3oEwFHd-KavZMTy5UJ8QZ6VcIwzMzMGt=s96-c"
//         }
//     ],
//     "stsTokenManager": {
//         "refreshToken": "AMf-vBxIffZhic9VaqUDZ7-vZrWNQhqetC0pgmmGpPiOEfKE8VEHDtGiSjDHTrFiuTAnZVkUjzCyIfnaFkvCawvRc8Aa-9vCdPjl3vuh6pc9YqWShV29cy4w5Z9WJDSTNgsIG9oBeNNt-20gT2bmdxrcLOKzEk3khNDSAcIkPs76Fh3dAXcPftwKEItxNTswngEXiUFNuGc4PQVDe-ad9_n4T6SvG34_4jw8hBhNiIiApDKK3unl2kJicxyNynJoGr5ZXQLRwUiX3t5TnnC89ZoYttOgfgiODJSa4gCTwoeoj3tLsKHKQejJnbrhsKY-uee-Sf7B10ZcpZ2M2L3MPVim6fi15hdbRPztTsY5UdeCSmPV9PevBy8jwhEEiVDyDYBC84Qe0qIXAgguW95iaB3MLV4e3N9lNw",
//         "accessToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjlkMjEzMGZlZjAyNTg3ZmQ4ODYxODg2OTgyMjczNGVmNzZhMTExNjUiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiRW1vbiBNb2xsYWgiLCJwaWN0dXJlIjoiaHR0cHM6Ly9saDMuZ29vZ2xldXNlcmNvbnRlbnQuY29tL2EvQUNnOG9jTGpCcG5zY1NzRlZxVjd6WTNRM29Fd0ZIZC1LYXZaTVR5NVVKOFFaNlZjSXd6TXpNR3Q9czk2LWMiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vbXktdG95LXRvcGlhIiwiYXVkIjoibXktdG95LXRvcGlhIiwiYXV0aF90aW1lIjoxNzYxMTE1MTU3LCJ1c2VyX2lkIjoiamVOTm90NGJjU1FNUXdwWEpkVWlvd09xVjlSMiIsInN1YiI6ImplTk5vdDRiY1NRTVF3cFhKZFVpb3dPcVY5UjIiLCJpYXQiOjE3NjExMTUxNTcsImV4cCI6MTc2MTExODc1NywiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJnb29nbGUuY29tIjpbIjEwMjM4NDcyOTIzOTIzNDE1Njk4NSJdfSwic2lnbl9pbl9wcm92aWRlciI6Imdvb2dsZS5jb20ifX0.u1D59D7JIPeLyLGar1K_Yehuw5iPyoN0ZuIrJT4l61-yKB3TUQawmw8UJIJHfta0IoSD8xaolyehSX3l1Q5dvqPz3T4xb1nEKW4MFo97F9vfsA5PCjEbZ896rURyc65nnx2kdSItrxpX67uFrP1zPgDmQqiFVWmw7CcUrS5V4093zZtoxF0t94LEdfXvErok06ew2KUs8C01oo3VvJrHk0OFr74vo3yHalND6lSuLE1_wOJB5VTM4SSR-440a5zQ6pcyMw8IfbfjnsBuEOs85memIQZ50VELpww1mElbdQ5WJlqMzeDz5J70bilzIR7yOlkVj6elGkEKnYWvfWYjVA",
//         "expirationTime": 1761118753207
//     },
//     "createdAt": "1761103135766",
//     "lastLoginAt": "1761115157790",
//     "apiKey": "AIzaSyA2kcBBoQFGQr5EIYt1MAd0YAQ4dXHLvM4",
//     "appName": "[DEFAULT]"
// }
