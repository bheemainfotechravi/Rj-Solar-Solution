// components/Navbar.jsx
import React from "react";

const Navbar = () => {

 const handleLogout = () => {
  localStorage.setItem("isAdmin", "false"); // set false
  window.location.href = "/generate_pdf";   // redirect
};

  return (
    <nav className="bg-gray-800 px-6 py-4 flex justify-between items-center">
      <h1 className="text-white text-lg font-semibold">MyApp</h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;