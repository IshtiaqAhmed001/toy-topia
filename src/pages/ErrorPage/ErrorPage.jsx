import React from "react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 text-center px-6">
      <h1 className="text-8xl font-extrabold text-primary mb-4">404</h1>
      <h2 className="text-3xl font-semibold text-gray-800 mb-3">
        Page Not Found
      </h2>
      <p className="text-gray-600 mb-8 max-w-md">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        Go Back Home
      </Link>
      <div className="mt-10 text-6xl text-primary animate-bounce">🧸</div>
    </div>
  );
};

export default ErrorPage;
