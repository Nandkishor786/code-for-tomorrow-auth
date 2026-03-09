import React from "react";
 import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
 
      <div className="flex items-center justify-center h-[80vh]">
        <div className="bg-white shadow-xl rounded-xl p-10 text-center w-[400px]">

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome 👋
          </h1>

          <p className="text-gray-600 mb-6">
            You are successfully logged in to your dashboard.
          </p>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>
      </div>

    </div>
  );
};

export default Home;