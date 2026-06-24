import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaBus } from "react-icons/fa";
import { useData } from "../../DashboardComponents/DataContext";
import api from "../../../../services/api";

const STATUS = {
  active:    { label: "نشطة",   cls: "bg-green-100 text-green-700" },
  inactive:  { label: "متوقفة", cls: "bg-red-100 text-red-600" },
  completed: { label: "مكتملة", cls: "bg-gray-100 text-gray-600" },
};

const ProductsList = () => {
  const [search, setSearch] = useState("");
  const { tripsData, fetchTrips } = useData();

  const filtered = useMemo(() => {
    const t = search.toLowerCase();
    return (tripsData || []).filter(
      (tr) =>
        tr.departureCity?.toLowerCase().includes(t) ||
        tr.arrivalCity?.toLowerCase().includes(t)
    );
  }, [tripsData, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذه الرحلة؟")) return;
    try {
      await api.delete(`/trips/${id}`);
      toast.success("تم حذف الرحلة بنجاح");
      fetchTrips();
    } catch (e) {
      toast.error(e?.response?.data?.message || "فشل الحذف");
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">إدارة الرحلات</h2>
          <p className="text-gray-500 text-sm mt-1">{tripsData.length} رحلة إجمالاً</p>
        </div>
        <Link
          to="/Dashboard/Products/addnew"
          className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          <FaPlus /> إضافة رحلة
        </Link>
      </div>

      <div className="relative mb-5 max-w-sm">
        <FaSearch className="absolute right-3 top-3 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث بمدينة المغادرة أو الوصول..."
          className="w-full border rounded-xl pr-10 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b">
              <tr>
                {["المسار", "التاريخ", "الأوقات", "السعر", "المقاعد", "الحالة", "إجراءات"].map((h) => (
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-400">
                    <FaBus className="text-4xl mx-auto mb-2 text-gray-300" />
                    لا توجد رحلات
                  </td>
                </tr>
              ) : (
                filtered.map((tr) => {
                  const st = STATUS[tr.status] ?? { label: tr.status, cls: "bg-gray-100 text-gray-600" };
                  return (
                    <tr key={tr._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-medium text-gray-800">
                        {tr.departureCity} → {tr.arrivalCity}
                      </td>
                      <td className="px-5 py-4 text-gray-600 text-sm">
                        {new Date(tr.departureDate).toLocaleDateString("ar-SY")}
                      </td>
                      <td className="px-5 py-4 text-gray-600 text-sm">
                        {tr.departureTime} - {tr.arrivalTime}
                      </td>
                      <td className="px-5 py-4 font-semibold text-green-600">{tr.price} ل.س</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">
                        {tr.availableSeats}/{tr.totalSeats}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${st.cls}`}>
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Link to={`/Dashboard/Products/Update/${tr._id}`}>
                            <FaEdit className="text-blue-600 hover:text-blue-800 text-lg" />
                          </Link>
                          <button onClick={() => handleDelete(tr._id)}>
                            <FaTrash className="text-red-500 hover:text-red-700 text-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductsList;
