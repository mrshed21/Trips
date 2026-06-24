import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { IoArrowBackSharp } from "react-icons/io5";
import { useData } from "../../DashboardComponents/DataContext";
import api from "../../../../services/api";

const AddNewUser = () => {
  const navigate = useNavigate();
  const { fetchUsers } = useData();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", password: "", role: "user",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/users", form);
      toast.success("تم إضافة المستخدم بنجاح");
      fetchUsers();
      navigate("/Dashboard/Users");
    } catch (err) {
      toast.error(err?.response?.data?.message || "فشل إضافة المستخدم");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "fullName", label: "الاسم الكامل", type: "text" },
    { name: "phone", label: "رقم الهاتف", type: "tel" },
    { name: "email", label: "البريد الإلكتروني", type: "email" },
    { name: "password", label: "كلمة المرور", type: "password" },
  ];

  return (
    <div className="p-6 max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">إضافة مستخدم جديد</h2>
        <Link to="/Dashboard/Users" className="flex items-center gap-1 text-sky-600 hover:text-sky-800">
          <IoArrowBackSharp /> رجوع
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {fields.map(({ name, label, type }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الدور</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              <option value="user">مستخدم</option>
              <option value="admin">مدير</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors mt-2"
          >
            {loading ? "جارٍ الإضافة..." : "إضافة المستخدم"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNewUser;
