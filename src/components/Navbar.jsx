import React from "react";
import { BiSolidDonateBlood, BiSolidDashboard } from "react-icons/bi";
import { Link, NavLink } from "react-router";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleLogout = async () => {
    try {
      await logOut();
      console.log("User logged out successfully");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const navLinks = (
    <>
      <li>
        <NavLink to="/donations" className="hover:text-error">
          Donation Requests
        </NavLink>
      </li>
      <li>
        <NavLink to="/search-donors" className="hover:text-error">
          Search Donors
        </NavLink>
      </li>
      <li>
        <NavLink to="/blogs" className="hover:text-error">
          Blog
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="bg-white shadow sticky top-0 z-50">
      <div className="navbar max-w-7xl mx-auto px-4">
        {/* Left: Logo */}
        <div className="navbar-start">
          <Link
            to="/"
            className="flex items-center gap-1 text-xl font-bold text-gray-800"
          >
            Life <BiSolidDonateBlood className="text-red-600 text-2xl" /> Share
          </Link>
        </div>

        {/* Center: Menu for large screen */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-gray-700 font-medium">
            {navLinks}
          </ul>
        </div>

        {/* Right: Auth buttons */}
        <div className="navbar-end gap-2">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="btn btn-outline btn-sm flex gap-1 items-center"
              >
                <BiSolidDashboard /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="btn bg-red-600 btn-sm text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className="btn bg-red-600 text-white hover:bg-red-700 btn-sm">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Dropdown for small screens */}
        <div className="dropdown dropdown-end lg:hidden ml-2">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-gray-700 font-medium"
          >
            {navLinks}
            {user ? (
              <>
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login">Login</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
