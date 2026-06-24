import { useState } from "react";
import { FaUser, FaLock, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/register", form);
      const { token, user } = res.data;
      login(token, user);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "حدث خطأ أثناء إنشاء الحساب");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-10">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">إنشاء حساب</h1>

        {error && (
          <p role="alert" className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {[
            { name: "fullName", type: "text",     placeholder: "الاسم الكامل",        icon: <FaUser /> },
            { name: "phone",    type: "tel",      placeholder: "رقم الهاتف",           icon: <FaPhone /> },
            { name: "email",    type: "email",    placeholder: "البريد الإلكتروني",    icon: <FaEnvelope /> },
            { name: "password", type: "password", placeholder: "كلمة المرور",          icon: <FaLock /> },
          ].map(({ name, type, placeholder, icon }) => (
            <div key={name} className="relative">
              <span className="absolute right-3 top-3.5 text-gray-400">{icon}</span>
              <input
                name={name} type={type} value={form[name]}
                onChange={handleChange} placeholder={placeholder}
                required disabled={loading}
                className="w-full border rounded-xl pr-10 px-4 py-3 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          ))}

          <button
            type="submit" disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-colors text-lg mt-1"
          >
            {loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
          </button>
        </form>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-5">
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="text-sky-600 font-semibold hover:underline">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
