import Logo from "../../assets/website/logo.jpg";
import DarkMode from "./DarkMode";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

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

const Navbar = ({ handleOrderPopup }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Prefer fullName, fall back to email, then to a generic label.
  const displayName = user?.fullName || user?.email || "حسابي";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* upper Navbar */}
      <div className="bg-gray-400/40 py-2">
        <div className="container flex justify-between items-center">
          <div>
            <Link to="/" className=" font-bold text-2xl sm:text-3xl flex gap-2">
              <img src={Logo} alt="Logo" className="w-14" />
              رحلات المحافظات
            </Link>
          </div>

          {/* Auth area: reacts instantly to AuthContext state */}
          <ul className="flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <li>
                  <Link className="hover:text-primary text-xl" to={"/login"}>
                    تسجيل دخول
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary text-xl" to={"/register"}>
                    تسجيل
                  </Link>
                </li>
              </>
            ) : (
              <>
                {/* Admin-only Dashboard link */}
                {user?.role === "admin" && (
                  <li>
                    <Link
                      className="hover:text-primary text-xl"
                      to={"/Dashboard"}
                    >
                      لوحة التحكم
                    </Link>
                  </li>
                )}

                {/* User name (fullName or email fallback) */}
                <li className="text-lg font-medium truncate max-w-[160px]">
                  {displayName}
                </li>

                {/* Logout — visually distinct (red outline) */}
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="border border-red-500 text-red-600 hover:bg-red-500 hover:text-white dark:border-red-400 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white text-lg font-semibold px-4 py-1 rounded-lg transition-colors duration-200"
                  >
                    تسجيل خروج
                  </button>
                </li>
              </>
            )}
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
        </ul>
      </div>
    </div>
  );
};

export default Navbar;