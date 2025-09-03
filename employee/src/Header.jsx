import React from "react";

function Header() {
  return (
    <header className="w-full bg-blue-700 text-white fixed top-0 left-0 z-50">
      <div className="w-full flex flex-col sm:flex-row items-center justify-between py-4 px-4">
        <a
          href="/"
          className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-0 hover:text-blue-300 transition-colors"
        >
          Employee Management System
        </a>
        <nav className="flex gap-4">
          <a
            href="/login"
            className="bg-blue-800 hover:bg-blue-900 transition px-4 py-2 rounded font-bold focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Login
          </a>
          <a
            href="/register"
            className="bg-blue-800 hover:bg-blue-900 transition px-4 py-2 rounded font-bold focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Register
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
