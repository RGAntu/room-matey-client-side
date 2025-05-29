import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Swal from "sweetalert2";
import { useLoaderData } from "react-router";

const Update = () => {
  const {
    _id,
    title,
    location,
    rentAmount,
    roomType,
    description,
    pets,
    smoking,
    owl,contact, userName, email
  } = useLoaderData();
  const handleUpdateRoomMate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updatedRoommate = Object.fromEntries(formData.entries());

    updatedRoommate.pets = form.pets.checked ? "on" : "";
    updatedRoommate.smoking = form.smoking.checked ? "on" : "";
    updatedRoommate.owl = form.owl.checked ? "on" : "";
    // console.log(updatedRoommate);

    fetch(`https://room-matey-server.vercel.app/addRoomMates/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedRoommate),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  };
  return (
    <div>
      <div>
        <h2>Update Your Info</h2>
      </div>

      <div>
        <Header></Header>
        <div>
          <div className="w-full md:w-8/12 lg:w-8/12 mx-auto p-10">
            <div className="my-10 text-center">
              <h2 className="text-3xl font-medium">Update Roommate</h2>
            </div>
            <form onSubmit={handleUpdateRoomMate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* title  */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                  <label className="label">Title</label>
                  <input
                    type="text"
                    className="input w-full"
                    name="title"
                    defaultValue={title}
                    placeholder="Looking for a roommate in NYC"
                  />
                </fieldset>
                {/* location  */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                  <label className="label">Location</label>
                  <input
                    type="text"
                    className="input w-full"
                    name="location"
                    defaultValue={location}
                    placeholder="location"
                  />
                </fieldset>
                {/* number */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                  <label className="label">Rent Amount</label>
                  <input
                    type="number"
                    className="input w-full"
                    name="rentAmount"
                    defaultValue={rentAmount}
                    placeholder="$100"
                  />
                </fieldset>
                {/* room type  */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                  <label className="label">Room Type</label>
                  <select
                    defaultValue={roomType}
                    name="roomType"
                    className="select"
                  >
                    <option>Single</option>
                    <option>Shared</option>
                    <option>Studio</option>
                  </select>
                </fieldset>
                {/* lifeStyle preference  */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                  <label>Lifestyle Preferences</label>
                  <div className="space-y-3  mt-2">
                    <div>
                      <input
                        type="checkbox"
                        name="pets"
                        defaultChecked={pets === "on"}
                      />{" "}
                      <label>Pets</label>
                    </div>
                    <div>
                      <input
                        type="checkbox"
                        name="smoking"
                        defaultChecked={smoking === "on"}
                      />{" "}
                      <label>Smoking</label>
                    </div>
                    <div>
                      <input
                        type="checkbox"
                        name="owl"
                        defaultChecked={owl === "on"}
                      />{" "}
                      <label>Night Owl</label>
                    </div>
                  </div>
                </fieldset>
                {/* description */}
                <fieldset className="fieldset  bg-base-200 border-base-300 rounded-box  border p-4">
                  <label className="label">Description</label>
                  <textarea
                    className="textarea  w-full"
                    name="description"
                    defaultValue={description}
                    placeholder="Describe the room..."
                  ></textarea>
                </fieldset>
                {/* contact info  */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                  <label className="label">Contact Info</label>
                  <input
                    type="tel"
                    className="input w-full"
                    name="contact"
                    defaultValue={contact}
                    readOnly
                    placeholder="Contact"
                  />
                </fieldset>
                {/* available */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                  <legend className="font-semibold">Availability</legend>
                  <div className="space-y-3 mt-2">
                    <div>
                      <input
                        type="radio"
                        name="availability"
                        value="Available"
                      />
                      <label className="ml-2">Available</label>
                    </div>
                    <div>
                      <input
                        type="radio"
                        name="availability"
                        value="Not Available"
                      />
                      <label className="ml-2">Not Available</label>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input w-full"
                    defaultValue={email}
                    name="email"
                    readOnly
                    placeholder="email"
                  />
                </fieldset>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                  <label className="label">User Name</label>
                  <input
                    type="text"
                    className="input w-full"
                    name="userName"
                    defaultValue={userName}
                    readOnly
                    placeholder="user-name "
                  />
                </fieldset>
              </div>
              <div className="text-center my-10">
                <input
                  type="submit"
                  name="add"
                  value="Update Roommate"
                  className="btn bg-[#A7D477] w-full text-lg "
                />
              </div>
            </form>
          </div>
        </div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Update;
