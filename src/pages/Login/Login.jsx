import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";

const Login = () => {
  const { signIn, user, setUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  console.log('from Login page: ',location)
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((result) => {
        setUser(result.user);
        navigate(`${location.state}`)

      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorCode, errorMessage);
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
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-primary mt-7">
              Login
            </button>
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
