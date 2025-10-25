import React, { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  document.title = "ToyTopia | Reset Password";
  const { resetPassword } = useContext(AuthContext);

  const handleResetPassword = (e) => {
    e.preventDefault();
    const email = e.target.email.value;

    resetPassword(email)
      .then(() => {
        toast.success(`A password reset link has been sent to ${email}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        toast.error(errorCode, errorMessage);
      });
  };

  return (
    <div className="w-11/12 mx-auto flex justify-center items-center min-h-[80vh]">
      <div className="card bg-base-100 w-full max-w-md shadow-2xl p-6">
        <h1 className="font-semibold text-3xl text-center text-primary my-4">
          Reset Your Password
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Enter your registered email address to receive a password reset link.
        </p>

        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label className="label text-lg">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input w-full"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Send Reset Link
          </button>

          <p className="text-center mt-3">
            Remember your password?{" "}
            <Link to="/auth/login" className="text-primary font-semibold">
              Go back to Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
