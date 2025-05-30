import React from "react";
import { useLoaderData } from "react-router";
import AddRoommateCard from "../components/AddRoommateCard";
import Slider from "../components/Slider";
import FAQ from "../components/FAQ";
import UseRoomMatey from "../components/UseRoomMatey";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  const addRoomMates = useLoaderData();
  console.log(addRoomMates);

  const availableRoommates = addRoomMates.filter(
    (roommate) => roommate.availability === "Available"
  );

  return (
    <div>
      <div>
        <Slider></Slider>
      </div>
      <div className="text-center space-y-4 mb-10 pt-10">
        <h2 className="text-3xl font-medium">
          {" "}
          <Typewriter
            words={["Find a roommate. Live better."]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </h2>
        <p className="text-gray-600">
          The easiest way to meet people you'll actually want to live with.
          Smart matching that prioritizes compatibility, <br />
          lifestyle, and trust. Because the right roommate means a better home,
          every day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 w-11/12 mx-auto py-10">
        {availableRoommates.slice(0, 6).map((roommate) => (
          <AddRoommateCard key={roommate._id} addRoomMate={roommate} />
        ))}
      </div>
      <UseRoomMatey></UseRoomMatey>
      <FAQ></FAQ>
    </div>
  );
};

export default Home;
