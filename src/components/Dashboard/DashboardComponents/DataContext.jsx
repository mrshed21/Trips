import { createContext, useContext, useState, useEffect } from "react";
import api from "../../../services/api";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [usersData, setUsersData] = useState([]);
  const [tripsData, setTripsData] = useState([]);
  const [stats, setStats] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users?limit=100");
      setUsersData(res.data?.users ?? res.data ?? []);
    } catch (e) {
      console.error("fetchUsers:", e);
    }
  };

  const fetchTrips = async () => {
    try {
      const res = await api.get("/trips?limit=100");
      setTripsData(res.data?.trips ?? res.data ?? []);
    } catch (e) {
      console.error("fetchTrips:", e);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get("/bookings/stats");
      setStats(res.data?.stats ?? res.data ?? null);
    } catch (e) {
      console.error("fetchStats:", e);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchTrips();
    fetchStats();
  }, []);

  return (
    <DataContext.Provider value={{ usersData, fetchUsers, tripsData, fetchTrips, stats, fetchStats }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
