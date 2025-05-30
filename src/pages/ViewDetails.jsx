import React, { use, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { AuthContext } from "../contexts/AuthContext";
import { useLoaderData } from "react-router";
import { GrLike } from "react-icons/gr";

const ViewDetails = () => {
  const { user } = use(AuthContext);
  const roommate = useLoaderData();
  const [likeCount, setLikeCount] = useState(roommate.likes || 0);
  const [error, setError] = useState("");

  const handleLike = async () => {
    if (user?.email === roommate.postedByEmail) {
      setError("You cannot like your own post.");
      return;
    }

    try {
      const res = await fetch(
        `https://room-matey-server.vercel.app/addRoomMates/like/${roommate._id}`,
        { method: "PATCH" }
      );
      const data = await res.json();
      setLikeCount(data.likes);
      setError("");
    } catch (err) {
      setError("Failed to update like count.");
    }
  };

  return (
    <div>
      <Header></Header>
      <div>
        <h2 className="text-3xl bg-green-100 py-5 text-center font-medium">
          View Details
        </h2>

        <div>
          <div className="w-11/12 md:w-6/12 lg:w-6/12 mx-auto p-4 ">
            <h1 className="text-2xl font-bold my-5">
              <span className="text-3xl text-[#A7D477]">{likeCount}</span>{" "}
              people interested in
            </h1>
            <div className=" p-4 bg-green-100 rounded-xl shadow space-y-5">
              <h2 className="text-3xl font-semibold">
                Title: {roommate.title}
              </h2>
              <p className="text-lg font-medium">
                Location:{" "}
                <span className="font-bold"> {roommate.location}</span>
              </p>
              <p className="text-lg font-medium">
                Rent Amount:{" "}
                <span className="font-bold">${roommate.rentAmount}</span>
              </p>
              <p className="text-lg font-medium">
                Room Type:{" "}
                <span className="font-bold"> {roommate.roomType}</span>
              </p>
              <p className="text-lg font-medium">
                Availability:{" "}
                <span className="font-bold">{roommate.availability}</span>
              </p>
              <p className="text-lg font-medium">
                UserName: <span className="font-bold">{roommate.userName}</span>
              </p>
              <p className="text-lg font-medium">
                Email: <span className="font-bold">{roommate.email}</span>{" "}
              </p>
              <p className="text-lg font-medium">
                Contact: <span className="font-bold">{roommate.contact}</span>
              </p>
              <p className="text-lg font-medium">
                Description:{" "}
                <span className="font-bold">{roommate.description}</span>
              </p>

              <button
                onClick={handleLike}
                className="text-2xl  mt-4 px-4 py-2 bg-[#A7D477] text-white rounded cursor-pointer"
              >
                <GrLike className="text-black" />
              </button>

              {error && <p className="text-red-500 mt-2">{error}</p>}
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default ViewDetails;
