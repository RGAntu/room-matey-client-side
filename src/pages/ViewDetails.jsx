import React, { use, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { AuthContext } from "../contexts/AuthContext";
import { useLoaderData } from "react-router";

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
        <h2 className="text-3xl text-center font-medium">View Details</h2>

        <div>
          <div className="p-4 max-w-xl mx-auto">
        <h1 className="text-xl font-bold">{likeCount} people interested in</h1>
        <div className="border p-4 rounded shadow">
          <h2>Title:  {roommate.title}</h2>
          <p>Location: {roommate.location}</p>
          <p>Room Type: {roommate.roomType}</p>
          <p>Contact: {roommate.contact}</p>
          
          
          <button
            onClick={handleLike}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Like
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
