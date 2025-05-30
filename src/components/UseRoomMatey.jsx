import React from "react";
import { Zoom } from "react-awesome-reveal";

const UseRoomMatey = () => {
  return (
    <div className="w-11/12 mx-auto p-5">
      <div className="card lg:card-side bg-base-100 shadow-sm">
        <figure className="lg:w-1/2">
          <img
            src="https://i.ibb.co/xqj8gpTH/slider4.jpg"
            alt="Why Use Room Matey?"
            className="w-full h-full object-cover"
          />
        </figure>
        <div className="card-body lg:w-1/2">
          <Zoom
            triggerOnce
            duration={800}
            delay={100}
            damping={0.5}
            cascade={false}
            fraction={0.2}
            direction="in"
          >
            <h2 className="card-title text-2xl font-semibold mb-4">
              Why Use Room Matey?
            </h2>
          </Zoom>
          <p className="text-base leading-relaxed text-gray-700">
            Room Matey is your trusted destination for finding roommates,
            flatmates, or co-living spaces with ease. We understand that
            securing the right living arrangement can be stressful, so we’ve
            designed a platform that makes the entire process simple, safe, and
            stress-free.
            <br />
            <br />
            Whether you're a student searching for a reliable roommate or a
            young professional seeking a compatible flatmate, Room Matey
            connects you with like-minded individuals who share your lifestyle,
            values, and housing goals.
            <br />
            <br />
            Explore a wide variety of verified listings—from cozy co-living
            spaces to fully furnished flats—tailored to suit your budget and
            preferences. Why wait? Start your search today and discover your
            ideal living situation with Room Matey—where better living begins
            with the right match.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UseRoomMatey;
