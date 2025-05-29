import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";
import Swal from "sweetalert2";

const MyLIstings = () => {
  const initialRoomMates = useLoaderData();
  const [roomMates, setRoomMates] = useState(initialRoomMates);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://room-matey-server.vercel.app/addRoomMates/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              const remainingRoommates = roomMates.filter(
                (roommate) => roommate._id !== id
              );
              setRoomMates(remainingRoommates);
              Swal.fire({
                title: "Deleted!",
                text: "Your roommate has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };
  return (
    <div className="py-10">
      <h2 className="text-3xl text-center font-medium pb-10">My Listings</h2>
      <div className="overflow-x-auto w-11/12 mx-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Rent</th>
              <th>Room Type</th>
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
                <td>
                  <div>
                    <Link
                      className="btn bg-[#A7D477] mr-5"
                      to={`/update/${roommate._id}`}
                    >
                      Update
                    </Link>

                    <button
                      onClick={() => handleDelete(roommate._id)}
                      className="btn btn-error"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyLIstings;
