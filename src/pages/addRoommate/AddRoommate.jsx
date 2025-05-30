import React from "react";
import Swal from "sweetalert2";

const AddRoommate = () => {
  const handleAddRoomMate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const addRoomMate = Object.fromEntries(formData.entries());
    console.log(addRoomMate);

    fetch("https://room-matey-server.vercel.app/addRoomMates", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(addRoomMate),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Roommate Added Successfully!",
            icon: "success",
            draggable: true,
          });
        }
      });
  };
  return (
    <div className="">
      <div className="w-full bg-green-100 py-5 my-5 text-center">
        <h2 className="text-3xl font-medium">Add to Find Roommate</h2>
      </div>
      <form className="w-full md:w-8/12 lg:w-8/12 mx-auto p-10" onSubmit={handleAddRoomMate}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* title  */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Title</label>
            <input
              type="text"
              className="input w-full"
              name="title"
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
              placeholder="$100"
            />
          </fieldset>
          {/* room type  */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <label className="label">Room Type</label>
            <select
              defaultValue="Pick a browser"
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
                <input type="checkbox" name="pets" /> <label>Pets</label>
              </div>
              <div>
                <input type="checkbox" name="smoking" /> <label>Smoking</label>
              </div>
              <div>
                <input type="checkbox" name="owl" /> <label>Night Owl</label>
              </div>
            </div>
          </fieldset>
          {/* description */}
          <fieldset className="fieldset  bg-base-200 border-base-300 rounded-box  border p-4">
            <label className="label">Description</label>
            <textarea
              className="textarea  w-full"
              name="description"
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
              placeholder="Contact"
            />
          </fieldset>
          {/* available */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="font-semibold">Availability</legend>
            <div className="space-y-3 mt-2">
              <div>
                <input type="radio" name="availability" value="Available" />
                <label className="ml-2">Available</label>
              </div>
              <div>
                <input type="radio" name="availability" value="Not Available" />
                <label className="ml-2">Not Available</label>
              </div>
            </div>
          </fieldset>

          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Email</label>
            <input
              type="email"
              className="input w-full"
              name="email"
              placeholder="email"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">User Name</label>
            <input
              type="text"
              className="input w-full"
              name="userName"
              placeholder="user-name "
            />
          </fieldset>
        </div>
        <div className="text-center my-10">
          <input
            type="submit"
            name="add"
            value="Add"
            className="btn bg-[#A7D477] w-full text-lg "
          />
        </div>
      </form>
    </div>
  );
};

export default AddRoommate;
