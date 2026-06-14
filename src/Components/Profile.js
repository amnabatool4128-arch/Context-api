import React, { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  if (!user) {
    return (
      <div className="flex justify-center mt-6">
        <div className="bg-yellow-100 text-yellow-800 px-6 py-3 rounded-lg shadow">
          Please login
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center mt-6">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome 
        </h2>
        <p className="text-lg text-blue-600 font-semibold">
          {user.username}
        </p>
      </div>
    </div>
  );
};

export default Profile;