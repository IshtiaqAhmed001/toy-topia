import React, { useContext } from "react";
import { FaUser } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className="px-3 py-2 rounded-md transition-colors hover:bg-[#422ad5] hover:text-white"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/toys"
          className="px-3 py-2 rounded-md transition-colors hover:bg-[#422ad5] hover:text-white"
        >
          Explore Toys
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className="px-3 py-2 rounded-md transition-colors hover:bg-[#422ad5] hover:text-white"
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/offers"
          className="px-3 py-2 rounded-md transition-colors hover:bg-[#422ad5] hover:text-white"
        >
          Offers
        </NavLink>
      </li>
      {user && user.email && (
        <li>
          <NavLink
            to="/auth/profile"
            className="px-3 py-2 rounded-md transition-colors hover:bg-[#422ad5] hover:text-white"
          >
            Profile
          </NavLink>
        </li>
      )}
    </>
  );

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("User signed out successfully!");
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  return (
    <nav className="bg-base-100 shadow-md sticky top-0 z-50">
      <div className="navbar w-11/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box shadow-lg mt-3 p-2 w-52"
            >
              {links}
            </ul>
          </div>
          <Link
            to="/"
            className="btn btn-ghost text-2xl font-bold text-primary"
          >
            ToyTopia
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">{links}</ul>
        </div>

        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-3">
              <img
                className="w-10 md:w-12 rounded-full border-2 border-primary"
                src={user.photoURL}
                alt="User"
                title={user?.displayName || user?.email}
              />
              <button
                onClick={handleLogout}
                className="btn btn-outline btn-primary btn-sm hover:bg-primary hover:text-white transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/auth/login"
              className="flex items-center gap-2 font-semibold text-primary text-lg btn btn-ghost hover:bg-[#422ad5] hover:text-white transition"
            >
              <FaUser className="text-2xl" /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
