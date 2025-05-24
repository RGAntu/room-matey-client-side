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
              className="w-12 h-12 object-cover"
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
        <div className=" hidden hover:block md:block lg:block">{user && user.name}</div>

        <img
          className="w-12 rounded-full"
          src={`${user ? user.photoURL : <FaUserCircle size={24} />}`}
          alt=""
        />
        {user ? (
          <button
            onClick={handleLogOut}
            className="btn bg-[#A7D477] text-white"
          >
            {" "}
            LogOut
          </button>
        ) : (
          <Link to="/auth/login" className="btn bg-[#A7D477] text-white">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;
