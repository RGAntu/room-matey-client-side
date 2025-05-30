import React from "react";
import { FaHome } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { GiConfirmed } from "react-icons/gi";
import { RiMoneyDollarBoxFill } from "react-icons/ri";
import { Link } from "react-router";

const AddRoommateCard = ({ addRoomMate }) => {
  const { title, location, rentAmount, roomType, availability } = addRoomMate;
  return (
    <div className="card bg-green-100 shadow-4xl ">
      <div className="card-body">
        <h3 className="text-xl dark:text-black font-medium">{title}</h3>
        <p className="dark:text-black">
          <FaLocationDot className="inline-block" /> {location}
        </p>
        <p className="dark:text-black">
          <RiMoneyDollarBoxFill className="inline-block" /> ${rentAmount}
        </p>
        <p className="dark:text-black">
          <FaHome className="inline-block" /> {roomType}
        </p>
        <p className="dark:text-black">
          <GiConfirmed className="inline-block" /> {availability}
        </p>
        <div className="card-actions justify-end">
          <Link
            className="btn bg-black text-white "
            to={`/viewDetails/${addRoomMate._id}`}
          >
            See More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AddRoommateCard;
