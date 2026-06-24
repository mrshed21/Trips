import React, { createContext, useContext, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { DataProvider } from "./DataContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const SheardLayout = ({ children }) => {
  return (
    <div className="relative flex w-screen min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col bg-[#F7F9FB] min-w-0 overflow-x-hidden">
        <div className="flex-1 overflow-y-auto">
          <ToastContainer position="top-left" rtl />
          <DataProvider>
            {children ?? <Outlet />}
          </DataProvider>
        </div>
      </div>
    </div>
  );
};

export default SheardLayout;
