import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBuilding, FaChartPie } from "react-icons/fa";
import { MdExpandMore } from "react-icons/md";

function Sidebar() {
  const [openMenu, setOpenMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-4 text-xl font-bold border-b">My App</div>
      <nav className="flex-1 p-4 space-y-2">
        {/* Dashboard */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 w-full p-2 rounded-md hover:bg-blue-100"
        >
          <FaChartPie className="text-blue-600" /> Dashboard
        </button>

        {/* Company Menu */}
        <div>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="flex items-center justify-between w-full p-2 rounded-md hover:bg-blue-100"
          >
            <span className="flex items-center gap-2">
              <FaBuilding className="text-blue-600" /> Company
            </span>
            <MdExpandMore
              className={`transition-transform ${openMenu ? "rotate-180" : ""}`}
            />
          </button>
          {openMenu && (
            <div className="ml-6 mt-2 space-y-1">
              <button
                onClick={() => navigate("/company/add")}
                className="block w-full text-left p-2 rounded-md hover:bg-blue-50"
              >
                ➕ Add Company
              </button>
              <button
                onClick={() => navigate("/company/list")}
                className="block w-full text-left p-2 rounded-md hover:bg-blue-50"
              >
                📋 List Company
              </button>
            </div>
          )}
        </div>
      </nav>
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-2 rounded-md"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
