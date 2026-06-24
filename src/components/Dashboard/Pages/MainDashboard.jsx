import { Outlet, useLocation } from "react-router-dom";
import SheardLayout from "../DashboardComponents/SharedLyout";
import { useData } from "../DashboardComponents/DataContext";
import { FaUsers, FaBus, FaMoneyBillWave } from "react-icons/fa";
import { FaTicket } from "react-icons/fa6";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4">
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${color}`}>
      <Icon className="text-white text-2xl" />
    </div>
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-3xl font-bold text-gray-800">{value ?? "—"}</p>
    </div>
  </div>
);

const DashboardHome = () => {
  const { usersData, tripsData, stats } = useData();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">نظرة عامة</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard icon={FaUsers} label="إجمالي المستخدمين" value={usersData.length} color="bg-sky-500" />
        <StatCard icon={FaBus} label="إجمالي الرحلات" value={tripsData.length} color="bg-indigo-500" />
        <StatCard icon={FaTicket} label="إجمالي الحجوزات" value={stats?.totalBookings} color="bg-green-500" />
        <StatCard icon={FaMoneyBillWave} label="إجمالي الإيرادات" value={stats?.totalRevenue ? `${stats.totalRevenue} ل.س` : "—"} color="bg-orange-500" />
      </div>

      {/* Recent stats breakdown */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { label: "حجوزات مؤكدة", value: stats.confirmedBookings, cls: "text-green-600 bg-green-50" },
            { label: "حجوزات ملغاة", value: stats.cancelledBookings, cls: "text-red-600 bg-red-50" },
            { label: "حجوزات مكتملة", value: stats.completedBookings, cls: "text-blue-600 bg-blue-50" },
          ].map(({ label, value, cls }) => (
            <div key={label} className={`rounded-2xl p-5 ${cls}`}>
              <p className="text-sm font-medium opacity-80">{label}</p>
              <p className="text-4xl font-bold mt-1">{value ?? 0}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const MainDashboard = () => {
  const location = useLocation();
  const isRoot = location.pathname === "/Dashboard";

  return (
    <SheardLayout>
      {isRoot ? <DashboardHome /> : <Outlet />}
    </SheardLayout>
  );
};

export default MainDashboard;
