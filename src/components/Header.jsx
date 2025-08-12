import React from "react";

const Header = () => {
  return (
    <header>
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-800 flex justify-between">
        <a href="">
          <img src="" alt="" />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Expense
          </span>
        </a>
        <div>
          <ul className="flex dark:text-white mt-1">
            <li className="mr-3">About</li>
            <li>Settings</li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
