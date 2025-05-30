import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogOut = () => {
    console.log("user Log Out");
    logOut()
      .then(() => {
        toast.success("Login Successfull!");
      })
      .catch((error) => {
        toast.error("Login out failed: " + error.message);
      });
  };
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/addRoommate">Add Roommate</NavLink>
      </li>
      <li>
        <NavLink to="/browseListings">Browser Listing</NavLink>
      </li>
      <li>
        <NavLink to="/myListings">My Listing</NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm w-11/12 mx-auto">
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
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex items-center gap-2 ">
          <div>
            <img
              className="w-12 h-12 hidden md:block lg:block object-cover"
              src="https://i.ibb.co/Mj1XbhD/roommatey-logo.png"
              alt="room-matey-logo"
            />
          </div>
          <div>
            <a className="text-3xl font-bold hidden md:block lg:block">
              Room<span className=" text-[#A7D477] ">Matey</span>
            </a>
          </div>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end flex  gap-5">
        <label className="toggle text-base-content">
          <input
            type="checkbox"
            value="synthwave"
            className="theme-controller"
          />

          <svg
            aria-label="sun"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2"></path>
              <path d="M12 20v2"></path>
              <path d="m4.93 4.93 1.41 1.41"></path>
              <path d="m17.66 17.66 1.41 1.41"></path>
              <path d="M2 12h2"></path>
              <path d="M20 12h2"></path>
              <path d="m6.34 17.66-1.41 1.41"></path>
              <path d="m19.07 4.93-1.41 1.41"></path>
            </g>
          </svg>

          <svg
            aria-label="moon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            </g>
          </svg>
        </label>

        <div className=" hidden hover:block md:block lg:block">
          {user && user.name}
        </div>
        <div className=" hidden hover:block md:block lg:block">
          {user && user.name}
        </div>

        <Link to="/signUp" className="btn bg-black text-white">
          Sign Up
        </Link>
        {user ? (
          <button
            onClick={handleLogOut}
            className="btn bg-[#A7D477] text-white"
          >
            {" "}
            LogOut
          </button>
        ) : (
          <Link to="/login" className="btn bg-[#A7D477] text-white">
            Login
          </Link>
        )}
        <img
          title={`${user?.displayName || "User"}\n${user?.email || ""}`}
          className="w-8 h-8 object-cover rounded-full"
          src={`${user ? user.photoURL : <FaUserCircle size={24} />}`}
          alt=""
        />
      </div>
    </div>
  );
};

export default Header;
