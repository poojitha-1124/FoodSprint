import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import myImage from '../assets/final_thali.png';

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const navigate = useNavigate();
  
  useEffect(() => {
    const authToken = localStorage.getItem("token");
    if (authToken) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/"); 
  };

  return (
    <div className="min-h-screen bg-[#90F50CAD]">
      {/* Main container */}
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
        <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content Section */}
          <div className="text-green-950">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-sm">
              Hungry? We’ve got you covered!
            </h1>
            <p className="text-lg sm:text-xl font-medium text-green-900 mb-6 drop-shadow-sm">
              Pre-book delicious homemade meals and favorite restaurant dishes, delivered right to your dorm or study spot.
            </p>
            <Link
              to="/menu"
              className="inline-block px-8 py-3 bg-green-900 text-white text-lg font-bold rounded-lg hover:bg-green-800 shadow-lg hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              Order Now
            </Link>
          </div>

          {/* Right Image Section */}
          <div className="flex justify-center items-center h-full w-full">
            <img
              src={myImage}
              alt="South Indian Thali"
              className="rounded-2xl shadow-2xl w-full h-[60vh] lg:h-[75vh] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
