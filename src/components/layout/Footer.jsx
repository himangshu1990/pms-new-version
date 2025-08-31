import React from "react";

function Footer() {
  return (
    <footer className="bg-white shadow-inner border-t border-gray-200 mt-6">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-center items-center text-sm text-gray-600">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold ml-1">My App</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
