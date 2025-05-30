import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";

const BrowseListings = () => {
  const initialRoomMates = useLoaderData();
  const [roomMates, setRoomMates] = useState(initialRoomMates);
  return (
    <div className="my-5">
      <h2 className="text-3xl bg-green-100 text-center font-medium py-5">
        Browse Listings
      </h2>
      <div className="md:overflow-x-auto w-11/12 mx-auto my-5">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Rent</th>
              <th>Room Type</th>
              <th>Availability</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {roomMates.map((roommate) => (
              <tr key={roommate._id}>
                <td>{roommate.title}</td>
                <td>{roommate.location}</td>
                <td>${roommate.rentAmount}</td>
                <td>{roommate.roomType}</td>
                <td>{roommate.availability}</td>
                <td>
                  <Link
                    className="btn bg-[#A7D477]"
                    to={`/viewDetails/${roommate._id}`}
                  >
                    See More
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrowseListings;
