import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center relative">
      <h1 className="text-xl font-bold">Admin Panel</h1>
      <div className="flex items-center gap-4 relative">
        {user && (
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 text-left focus:outline-none"
            >
              <div className="hidden sm:block leading-tight">
                <span className="font-semibold block">
                  {user.name} - {user.role}
                </span>
                <span className="text-sm text-gray-600">{user.email}</span>
              </div>
              <img
                src={user.profile_img || "https://via.placeholder.com/40"}
                alt="profile"
                className="w-10 h-10 rounded-full border"
              />
            </button>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg z-50">
                <button
                  onClick={() => {
                    setOpen(false);
                    navigate("/change-password");
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Change Password
                </button>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
