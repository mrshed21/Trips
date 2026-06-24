import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiOutlineMenu } from "react-icons/hi";
import { RiCloseLine } from "react-icons/ri";
import { FaBus, FaUsers, FaChartBar } from "react-icons/fa";
import { FaTicket } from "react-icons/fa6";
import { CgLogOut } from "react-icons/cg";
import { useAuth } from "../../../context/AuthContext";

const links = [
  { name: "الإحصائيات", to: "/Dashboard", icon: FaChartBar, end: true },
  { name: "الرحلات", to: "/Dashboard/Products", icon: FaBus },
  { name: "المستخدمون", to: "/Dashboard/Users", icon: FaUsers },
];

const NavLinks = ({ handleClick }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
    handleClick?.();
  };

  return (
    <div className="mt-6 flex flex-col flex-1">
      <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">القائمة</p>
      <ul className="flex flex-col gap-1">
        {links.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-sky-600 text-white shadow"
                    : "text-gray-700 hover:bg-sky-50 hover:text-sky-700"
                }`
              }
              onClick={() => handleClick?.()}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-600 hover:bg-red-50 font-medium transition-colors"
        >
          <CgLogOut className="w-5 h-5" />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

const Sidebar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <div className="md:flex hidden flex-col w-[240px] h-screen bg-white border-l border-gray-200 py-5 px-3 shadow-sm">
        <Link to="/" className="text-center text-sky-700 font-bold text-lg mb-4 px-3">
          🚌 لوحة التحكم
        </Link>
        <NavLinks />
      </div>

      {/* Mobile toggle */}
      <div className="absolute md:hidden block top-4 right-4 z-20">
        {!mobileMenuOpen ? (
          <HiOutlineMenu className="w-7 h-7 text-sky-700 cursor-pointer" onClick={() => setMobileMenuOpen(true)} />
        ) : (
          <RiCloseLine className="w-7 h-7 text-white cursor-pointer" onClick={() => setMobileMenuOpen(false)} />
        )}
      </div>

      {/* Mobile sidebar */}
      <div
        className={`absolute top-0 h-screen w-64 bg-white z-10 p-5 flex flex-col shadow-xl md:hidden transition-all duration-300 ${
          mobileMenuOpen ? "right-0" : "-right-full"
        }`}
      >
        <p className="text-sky-700 font-bold text-lg mb-4">🚌 لوحة التحكم</p>
        <NavLinks handleClick={() => setMobileMenuOpen(false)} />
      </div>
    </>
  );
};

export default Sidebar;
