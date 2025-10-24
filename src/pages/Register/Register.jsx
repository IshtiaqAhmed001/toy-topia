import React, { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";

const Register = () => {
  const { user, setUser, createUser, updateUser } = useContext(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
          })
          .catch((error) => {
            alert(error);
            setUser(user);
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        alert(errorCode, errorMessage);
        // ..
      });
  };
  return (
    <div className="w-11/12 mx-auto flex justify-center items-center">
      <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl my-20">
        <form onSubmit={handleRegister} className="card-body">
          <h1 className="font-semibold text-4xl text-center  text-primary my-4">
            Register now!
          </h1>
          <fieldset className="fieldset">
            <label className="label text-lg">Name</label>
            <input
              name="name"
              type="text"
              className="input w-full mb-4"
              placeholder="Your name"
            />

            <label className="label text-lg">Email</label>
            <input
              name="email"
              type="email"
              className="input w-full mb-4"
              placeholder="Email"
            />
            <label className="label text-lg">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input w-full mb-4"
              placeholder="Photo URL"
            />

            <label className="label text-lg">Password</label>
            <input
              name="password"
              type="password"
              className="input w-full mb-2"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary mt-7">
              Register
            </button>
          </fieldset>
          <p>
            Already have an account?{" "}
            <Link to="/auth/login" className="text-primary font-semibold">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
