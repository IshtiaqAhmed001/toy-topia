import React, { useContext } from "react";
import { FaUser } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../providers/AuthProvider";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const links = (
    <>
      <li className="hover:bg-[#422ad5] hover:rounded-md hover:text-white">
        <NavLink to="/">Home</NavLink>
      </li>
      <li className="hover:bg-[#422ad5] hover:rounded-md hover:text-white">
        <NavLink to="/toys">Explore Toys</NavLink>
      </li>
      <li className="hover:bg-[#422ad5] hover:rounded-md hover:text-white">
        <NavLink to="/about">About</NavLink>
      </li>
      <li className="hover:bg-[#422ad5] hover:rounded-md hover:text-white">
        <NavLink to="/offers">Offers</NavLink>
      </li>
      <li className="hover:bg-[#422ad5] hover:rounded-md hover:text-white">
        <NavLink to="/auth/profile">Profile</NavLink>
      </li>
    </>
  );

  const handleLogout = () => {
    logOut()
      .then(() => {
        alert("User signed out successfully!");
      })
      .catch((error) => {
        alert(error);
      });
  };

  return (
    <nav className="bg-base-100 shadow-sm">
      <div className="navbar w-11/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link to="/" className="btn btn-ghost text-xl text-primary">
            ToyTopia
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <h5 className="flex items-center gap-2 font-semibold text-primary text-lg">
              <img className="w-8 md:w-12 rounded-full" src={user.photoURL} alt="" />
              {/* <span>{user.email}</span>{" "} */}
              <p onClick={handleLogout} className="cursor-pointer">
                Logout
              </p>
            </h5>
          ) : (
            <Link
              to="/auth/login"
              className="flex items-center gap-2 font-semibold text-primary text-lg"
            >
              <FaUser className="text-2xl" /> Login{" "}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
