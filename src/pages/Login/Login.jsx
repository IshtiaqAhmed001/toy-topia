import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";

const Login = () => {
  document.title = "ToyTopia | Login";
  const { signIn, signInWithGoogle, user, setUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((result) => {
        setUser(result.user);
        toast.success('Login successful!')
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorCode, errorMessage);
      });
  };
  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        setUser(result.user);
         toast.success("Login successful!");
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
        <form onSubmit={handleLogin} className="card-body">
          <h1 className="font-semibold text-4xl text-center  text-primary my-4">
            Login now!
          </h1>
          <fieldset className="fieldset">
            <label className="label text-lg">Email</label>
            <input
              name="email"
              type="email"
              className="input w-full mb-4"
              placeholder="Email"
            />
            <label className="label text-lg">Password</label>
            <input
              name="password"
              type="password"
              className="input w-full mb-2"
              placeholder="Password"
            />
            <div>
              <Link
                className="link link-hover underline"
                to="/auth/resetPassword"
              >
                Forgot password?
              </Link>
            </div>
            <button type="submit" className="btn btn-primary mt-7">
              Login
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
                <span className="text-lg font-medium">Login with Google</span>
              </button>
            </div>
          </fieldset>
          <p>
            Don't have an account?{" "}
            <Link to="/auth/register" className="text-primary font-semibold">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
