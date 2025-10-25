import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { VscEye } from "react-icons/vsc";
import { toast } from "react-toastify";

const Register = () => {
  document.title = "ToyTopia | Register";
  const [showPassword, setShowPassword] = useState(false);
  const { user, setUser, createUser, updateUser, signInWithGoogle } =
    useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters and contain both uppercase and lowercase letters."
      );
      return;
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            toast.success("Registration successful!");
            navigate(`${location.state ? location.state : "/"}`);
          })
          .catch((error) => {
            toast.error(error);
            setUser(user);
            navigate(`${location.state ? location.state : "/"}`);
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        toast.error(errorCode, errorMessage);
        // ..
      });
  };

  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        setUser(result.user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorCode, errorMessage);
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
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                className="input w-full mb-2 pr-10"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-3 right-3 flex items-center text-gray-500"
              >
                {showPassword ? (
                  <FaEyeSlash className="text-lg" />
                ) : (
                  <VscEye className="text-lg" />
                )}
              </button>
            </div>
            <button type="submit" className="btn btn-primary mt-7">
              Register
            </button>
            <div className="flex items-center my-4">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="px-3 text-gray-500 text-sm">OR</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleLoginWithGoogle}
                className="flex items-center justify-center gap-3 w-full btn bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 shadow-sm transition-all"
              >
                <FcGoogle className="text-2xl" />
                <span className="text-lg font-medium">Sign up with Google</span>
              </button>
            </div>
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
