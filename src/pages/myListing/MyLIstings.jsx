import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';

const MyLIstings = () => {
    const initialRoomMates = useLoaderData();
    const  [roomMates, setRoomMates ] = useState(initialRoomMates);
    return (
        <div className='py-10'>
            <h2 className='text-3xl text-center font-medium pb-10'>My Listings</h2>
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
      {
        roomMates.map((roommate) => <tr key={roommate._id}> 
        <td>{roommate.title}</td>
        <td>{roommate.location}</td>
        <td>{roommate.rentAmount}</td>
        <td>{roommate.roomType}</td>
        <td>
          <div>
            <button className='btn btn-success mr-5'>Update</button>
            <button className='btn btn-error'>Delete</button>
          </div>
        </td>
        </tr>)
      }
      
    </tbody>
  </table>
</div>
        </div>
    );
};

export default MyLIstings;