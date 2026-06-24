import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const PageLayout = () => (
  <div className="bg-white dark:bg-gray-900 dark:text-white min-h-screen">
    <Navbar />
    <Outlet />
  </div>
);

export default PageLayout;
