import { useState } from "react";
import Logo from "../../assets/website/logo.jpg";
import DarkMode from "./DarkMode";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { useAuth } from "../../context/AuthContext";

const Navlinks = [
  { id: 1, name: "الرئيسية", link: "/" },
  { id: 2, name: "الرحلات", link: "/Trips" },
  { id: 3, name: "أفضل رحلات", link: "/BestTrips" },
  { id: 4, name: "تواصل معنا", link: "/ContactUs" },
];

const Navbar = ({ handleOrderPopup }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const displayName = user?.fullName?.split(" ")[0] || user?.email || "حسابي";

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* Upper Navbar */}
      <div className="bg-gray-400/40 py-2">
        <div className="container flex justify-between items-center gap-2">
          {/* Logo */}
          <Link to="/" className="font-bold text-lg sm:text-2xl flex items-center gap-2 shrink-0">
            <img src={Logo} alt="Logo" className="w-10 sm:w-14" />
            <span className="hidden xs:inline">رحلات المحافظات</span>
          </Link>

          {/* Desktop auth links */}
          <ul className="hidden md:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <li><Link className="hover:text-primary text-base" to="/login">تسجيل دخول</Link></li>
                <li>
                  <Link className="bg-sky-600 hover:bg-sky-700 text-white text-base font-semibold px-4 py-1.5 rounded-lg transition-colors" to="/register">
                    إنشاء حساب
                  </Link>
                </li>
              </>
            ) : (
              <>
                {user?.role === "admin" && (
                  <li><Link className="hover:text-primary text-base" to="/Dashboard">لوحة التحكم</Link></li>
                )}
                <li><Link className="hover:text-primary text-base font-medium" to="/profile">{displayName}</Link></li>
                <li><Link className="hover:text-primary text-base" to="/my-bookings">حجوزاتي</Link></li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="border border-red-500 text-red-600 hover:bg-red-500 hover:text-white text-base font-semibold px-3 py-1 rounded-lg transition-colors"
                  >
                    خروج
                  </button>
                </li>
              </>
            )}
          </ul>

          {/* Right side: darkmode + hamburger */}
          <div className="flex items-center gap-3">
            <DarkMode />
            <button
              className="md:hidden p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="القائمة"
            >
              {menuOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop lower Navbar */}
      <div className="hidden sm:flex justify-center py-1">
        <ul className="flex text-base items-center gap-2">
          {Navlinks.map(({ id, name, link }) => (
            <li key={id}>
              <Link to={link} className="inline-block px-5 py-1 hover:text-primary duration-200">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700 px-4 pb-4 flex flex-col gap-2">
          {/* Nav links */}
          {Navlinks.map(({ id, name, link }) => (
            <Link
              key={id}
              to={link}
              onClick={() => setMenuOpen(false)}
              className="py-2 border-b dark:border-gray-700 hover:text-sky-600 transition-colors"
            >
              {name}
            </Link>
          ))}

          {/* Auth links */}
          <div className="pt-2 flex flex-col gap-2">
            {!isAuthenticated ? (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}
                  className="text-center py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  تسجيل دخول
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}
                  className="text-center py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg transition-colors font-semibold">
                  إنشاء حساب
                </Link>
              </>
            ) : (
              <>
                {user?.role === "admin" && (
                  <Link to="/Dashboard" onClick={() => setMenuOpen(false)}
                    className="py-2 hover:text-sky-600 transition-colors">لوحة التحكم</Link>
                )}
                <Link to="/profile" onClick={() => setMenuOpen(false)}
                  className="py-2 hover:text-sky-600 transition-colors">الملف الشخصي — {displayName}</Link>
                <Link to="/my-bookings" onClick={() => setMenuOpen(false)}
                  className="py-2 hover:text-sky-600 transition-colors">حجوزاتي</Link>
                <button onClick={handleLogout}
                  className="py-2 text-red-600 border border-red-400 rounded-lg hover:bg-red-50 transition-colors font-semibold">
                  تسجيل خروج
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
