import React, { useContext, useState } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [message, setMessage] = useState("");

  document.title = "ToyTopia | Profile";
  
  const handleUpdate = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo =e.target.photo.value;

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        // update local React state
        setUser({ ...user, displayName: name, photoURL: photo });
        setMessage("Profile updated successfully!");
      })
      .catch((error) => {
        toast.error(error);
        setMessage("Failed to update profile.");
      });
  };

  return (
    <main className="w-11/12 mx-auto py-10 flex justify-center">
      <div className="card bg-base-100 w-full max-w-md shadow-2xl p-8">
        <h1 className="text-3xl font-semibold text-center text-primary mb-6">
          My Profile
        </h1>

        <div className="text-center mb-6">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName}
              className="w-24 h-24 rounded-full mx-auto"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto flex items-center justify-center">
              No Photo
            </div>
          )}
        </div>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="label text-lg">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={name}
              className="input w-full"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="label text-lg">Photo URL</label>
            <input
              type="text"
              name="photo"
              defaultValue={photo}
              className="input w-full"
              placeholder="Photo URL"
            />
          </div>

          <div>
            <label className="label text-lg">Email</label>
            <input
              type="email"
              name="email"
              defaultValue={user?.email}
              disabled
              className="input w-full bg-gray-100"
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Save Changes
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-green-600 font-medium">
            {message}
          </p>
        )}
      </div>
    </main>
  );
};

export default MyProfile;
