import React, { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menu = ["Home", "Reviews", "Contact"];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-opacity-50 z-40 lg:hidden"
          onClick={closeMobileMenu}
        ></div>
      )}

      <nav className="flex w-full px-4 py-4 justify-between items-center rounded-sm mt-2 relative">
        {/* Logo */}
        <div className="ml-2 lg:ml-5">
          <h1 className="text-2xl text-white font-bold">Airdrop</h1>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex list-none justify-center items-center mr-3">
          {menu.map((menus, index) => (
            <li
              key={index}
              className="mx-2 my-auto text-gray-300 hover:text-red-500 duration-300 font-semibold text-lg p-0"
            >
              <a href={`#${menus}`} className="px-2 py-1">
                {menus}
              </a>
            </li>
          ))}
          <a
            href="#airdrop"
            className="text-center text-gray-200 font-semibold text-lg px-4 py-2 rounded-full mx-2 bg-btn-500 hover:bg-btn-600 duration-300"
          >
            claim airdrop
          </a>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-8 h-8 relative z-50"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-1" : ""
            }`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-white my-1.5 transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-1" : ""
            }`}
          ></span>
        </button>

        {/* Mobile Navigation Menu */}
        <div
          className={`
          fixed top-0 right-0 h-full w-64 bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out z-50 lg:hidden
          ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}
        `}
        >
          {/* Close Button */}
          <div className="flex justify-between items-center p-4 border-b border-gray-700">
            <h2 className="text-white text-xl font-bold">Menu</h2>
            <button
              onClick={closeMobileMenu}
              className="text-white text-2xl p-2 hover:text-red-500 duration-300"
            >
              ×
            </button>
          </div>

          {/* Mobile Menu Items */}
          <ul className="flex flex-col p-4 space-y-4">
            {menu.map((menus, index) => (
              <li key={index}>
                <a
                  href={`#${menus}`}
                  className="block text-gray-300 hover:text-red-500 duration-300 font-semibold text-lg py-3 px-4 rounded-lg hover:bg-gray-800"
                  onClick={closeMobileMenu}
                >
                  {menus}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a
                href="#airdrop"
                className="block text-center text-white font-semibold text-lg py-3 px-4 rounded-full bg-btn-500 hover:bg-btn-600 duration-300"
                onClick={closeMobileMenu}
              >
                claim airdrop
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;
