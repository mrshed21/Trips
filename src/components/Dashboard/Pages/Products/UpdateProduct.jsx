import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { IoArrowBackSharp } from "react-icons/io5";
import { useData } from "../../DashboardComponents/DataContext";
import api from "../../../../services/api";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tripsData, fetchTrips } = useData();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    departureCity: "", arrivalCity: "",
    departureDate: "", departureTime: "", arrivalTime: "",
    price: "", totalSeats: "", description: "", status: "active",
  });

  useEffect(() => {
    const trip = tripsData.find((t) => t._id === id);
    if (trip) {
      setForm({
        departureCity: trip.departureCity ?? "",
        arrivalCity: trip.arrivalCity ?? "",
        departureDate: trip.departureDate?.slice(0, 10) ?? "",
        departureTime: trip.departureTime ?? "",
        arrivalTime: trip.arrivalTime ?? "",
        price: trip.price ?? "",
        totalSeats: trip.totalSeats ?? "",
        description: trip.description ?? "",
        status: trip.status ?? "active",
      });
    }
  }, [id, tripsData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.patch(`/trips/${id}`, { ...form, price: Number(form.price), totalSeats: Number(form.totalSeats) });
      toast.success("تم تحديث الرحلة بنجاح");
      fetchTrips();
      navigate("/Dashboard/Products");
    } catch (err) {
      toast.error(err?.response?.data?.message || "فشل التحديث");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    [{ name: "departureCity", label: "مدينة المغادرة" }, { name: "arrivalCity", label: "مدينة الوصول" }],
    [{ name: "departureDate", label: "تاريخ الرحلة", type: "date" }],
    [{ name: "departureTime", label: "وقت الانطلاق", type: "time" }, { name: "arrivalTime", label: "وقت الوصول", type: "time" }],
    [{ name: "price", label: "السعر (ل.س)", type: "number" }, { name: "totalSeats", label: "عدد المقاعد الكلي", type: "number" }],
  ];

  return (
    <div className="p-6 max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">تعديل الرحلة</h2>
        <Link to="/Dashboard/Products" className="flex items-center gap-1 text-sky-600 hover:text-sky-800">
          <IoArrowBackSharp /> رجوع
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {fields.map((row, i) => (
            <div key={i} className={`grid gap-4 ${row.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
              {row.map(({ name, label, type = "text" }) => (
                <div key={name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    name={name} type={type} value={form[name]}
                    onChange={handleChange} required
                    className="w-full border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </div>
              ))}
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
            <select
              name="status" value={form.status} onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              <option value="active">نشطة</option>
              <option value="inactive">متوقفة</option>
              <option value="completed">مكتملة</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">وصف الرحلة (اختياري)</label>
            <textarea
              name="description" value={form.description} onChange={handleChange} rows={3}
              className="w-full border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none"
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            {loading ? "جارٍ الحفظ..." : "حفظ التغييرات"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;
