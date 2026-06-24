import React from "react";
// import ReactDom from 'react-dom';
// import { BrowserRouter as Router,Route,Switch,link } from "react-router-dom";
import Logo from "../../assets/website/logo.jpg";
// import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa";
import DarkMode from "./DarkMode";
import { Link } from "react-router-dom";
// import login from "../login/Login";

const Navlinks = [
  {
    id: 1,
    name: "الرئيسية",
    link: "/",
  },
  {
    id: 2,
    name: "الرحلات",
    link: "/Trips",
  },
  {
    id: 3,
    name: "افضل رحلات ",
    link: "/BestTrips",
  },
  {
    id: 4,
    name: " تواصل معنا ",
    link: "/ContactUs",
  },

 
];

const DropdownLinks = [];

const Navbar = ({ handleOrderPopup }) => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* upper Navbar */}
      <div className="bg-gray-400/40 py-2">
        <div className="container flex justify-between items-center">
          <div>
            <Link to="#" className=" font-bold text-2xl sm:text-3xl flex gap-2">
              <img src={Logo} alt="Logo" className="w-14" />
              رحلات المحافظات
            </Link>
          </div>
          <ul>
            <li>
              <Link className="hover:text-primary text-xl " to={"/login"}>
             تسجيل دخول
              </Link>
            </li>
          </ul>

          {/* search bar */}
          <div className="flex justify-between items-center gap-4">
            <div className="relative group hidden sm:block"></div>

            {/* Darkmode Switch */}
            <div>
              <DarkMode />
            </div>
          </div>
        </div>
      </div>
      {/* lower Navbar */}
      <div data-aos="zoom-in" className="flex justify-center">
        <ul className="sm:flex hidden  text-lg items-center gap-4">
          {Navlinks.map(({ id, name, link }) => (
            <li key={id}>
              <Link
                to={link}
                className="inline-block px-8 hover:text-primary duration-200"
              >
                {name}
              </Link>
            </li>
          ))}
          {/* Simple Dropdown and Links */}
          <li className="group relative cursor-pointer">
            <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
              <ul>
                {DropdownLinks.map((data) => (
                  <li key={id}>
                    <a
                      href={link}
                      className="inline-block w-full rounded-md p-2 hover:bg-primary/20 "
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
