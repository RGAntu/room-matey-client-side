import React from "react";
import { Link } from "react-router";

const AddRoommateCard = ({ addRoomMate }) => {
  const { title, availability } = addRoomMate;
  return (
    <div className="card bg-[#a7d477] shadow-2xl ">
      <div className="card-body">
        <h3 className="text-lg dark:text-black font-medium">{title}</h3>
        <p className="dark:text-black">{availability}</p>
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
