import React from "react";
import { Link } from "react-router";

const AddRoommateCard = ({ addRoomMate }) => {
  const { title, availability } = addRoomMate;
  return (
    <div className="card bg-[#A7D477] shadow-sm ">
      <div className="card-body">
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="">{availability}</p>
        <div className="card-actions justify-end">
          <Link
                  className="btn "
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
