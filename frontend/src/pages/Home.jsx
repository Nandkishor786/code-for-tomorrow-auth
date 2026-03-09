import React from 'react'
import Navbar from '../compoents/Navbar'
import { useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    navigate("/login");
  };

  return (
    <div>
      <Navbar/>

      <button
      onClick={logout}
      className="bg-red-500 text-white px-4 py-2 m-5"
      >
        Logout
      </button>

    </div>
  )
}

export default Home