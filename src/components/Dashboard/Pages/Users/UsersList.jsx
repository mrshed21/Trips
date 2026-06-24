import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaSearch, FaUserPlus, FaEdit, FaTrash, FaToggleOn, FaToggleOff } from "react-icons/fa";
import { useData } from "../../DashboardComponents/DataContext";
import api from "../../../../services/api";

const UsersList = () => {
  const [search, setSearch] = useState("");
  const { usersData, fetchUsers } = useData();

  const filtered = useMemo(() => {
    const t = search.toLowerCase();
    return (usersData || []).filter(
      (u) =>
        u.fullName?.toLowerCase().includes(t) ||
        u.email?.toLowerCase().includes(t) ||
        u.phone?.includes(t)
    );
  }, [usersData, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success("تم حذف المستخدم بنجاح");
      fetchUsers();
    } catch (e) {
      toast.error(e?.response?.data?.message || "فشل الحذف");
    }
  };

  const handleToggle = async (id) => {
    try {
      await api.patch(`/users/${id}/toggle-status`);
      toast.success("تم تحديث الحالة");
      fetchUsers();
    } catch (e) {
      toast.error("فشل تحديث الحالة");
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">المستخدمون</h2>
          <p className="text-gray-500 text-sm mt-1">{usersData.length} مستخدم إجمالاً</p>
        </div>
        <Link
          to="/Dashboard/Users/addnew"
          className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          <FaUserPlus /> إضافة مستخدم
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-sm">
        <FaSearch className="absolute right-3 top-3 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث بالاسم أو البريد أو الهاتف..."
          className="w-full border rounded-xl pr-10 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b">
              <tr>
                {["الاسم", "البريد الإلكتروني", "الهاتف", "الدور", "الحالة", "إجراءات"].map((h) => (
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-400">لا توجد نتائج</td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-medium text-gray-800">{u.fullName || "—"}</td>
                    <td className="px-5 py-4 text-gray-600 text-sm">{u.email}</td>
                    <td className="px-5 py-4 text-gray-600 text-sm">{u.phone || "—"}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-sky-100 text-sky-700"
                      }`}>
                        {u.role === "admin" ? "مدير" : "مستخدم"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button onClick={() => handleToggle(u._id)} title="تبديل الحالة">
                        {u.isActive
                          ? <FaToggleOn className="text-green-500 text-2xl" />
                          : <FaToggleOff className="text-gray-400 text-2xl" />
                        }
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Link to={`/Dashboard/Users/Update/${u._id}`}>
                          <FaEdit className="text-blue-600 hover:text-blue-800 text-lg" />
                        </Link>
                        <button onClick={() => handleDelete(u._id)}>
                          <FaTrash className="text-red-500 hover:text-red-700 text-lg" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersList;
