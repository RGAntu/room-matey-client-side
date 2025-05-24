import React from "react";
import { Link } from "react-router";

const Error = () => {
  return (
    <div className="text-center space-y-2 py-5">
      <div className="w-[50%] mx-auto">
        <img
          className="w-full h-full  mx-auto p-5 object-cover"
          src="https://i.ibb.co/JwvbMj89/error.jpg"
          alt="error"
        />
      </div>
      <p className="text-4xl font-bold ">Sorry, the page can't be found</p>
      <p className="text-lg font-medium text-accent">
        The page you were looking for appears does not exist.
      </p>

      <Link to="/">
        <button className="btn btn-secondary mt-5">Back to Home</button>
      </Link>
    </div>
  );
};

export default Error; 
