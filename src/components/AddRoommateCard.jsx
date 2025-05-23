import React from "react";

const AddRoommateCard = ({ addRoomMate }) => {
  const { title, availability } = addRoomMate;
  return (
    <div className="card bg-pink-300 w-96 shadow-sm ">
      <div className="card-body">
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="">{availability}</p>
        <div className="card-actions justify-end">
          <button className="btn bg-[#a7d477]">See More</button>
        </div>
      </div>
    </div>
  );
};

export default AddRoommateCard;
