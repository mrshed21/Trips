import { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaSave } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

const Section = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
    <h3 className="text-xl font-bold border-b pb-3 mb-5 dark:border-gray-600">{title}</h3>
    {children}
  </div>
);

const Profile = () => {
  const { user, setUser } = useAuth();

  // Profile form
  const [profile, setProfile] = useState({
    fullName: user?.fullName ?? "",
    phone: user?.phone ?? "",
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState({ text: "", type: "" });

  // Password form
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passLoading, setPassLoading] = useState(false);
  const [passMsg, setPassMsg] = useState({ text: "", type: "" });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMsg({ text: "", type: "" });

    try {
      const res = await api.patch("/auth/update-profile", profile);
      const updatedUser = res.data?.user ?? res.data ?? res;
      setUser({ ...user, ...updatedUser });
      setProfileMsg({ text: "تم تحديث الملف الشخصي بنجاح ✓", type: "success" });
    } catch (err) {
      setProfileMsg({
        text: err?.response?.data?.message || "فشل التحديث، حاول مجدداً.",
        type: "error",
      });
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPassMsg({ text: "كلمة المرور الجديدة وتأكيدها غير متطابقتين.", type: "error" });
      return;
    }
    setPassLoading(true);
    setPassMsg({ text: "", type: "" });

    try {
      await api.patch("/auth/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPassMsg({ text: "تم تغيير كلمة المرور بنجاح ✓", type: "success" });
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPassMsg({
        text: err?.response?.data?.message || "فشل تغيير كلمة المرور.",
        type: "error",
      });
    } finally {
      setPassLoading(false);
    }
  };

  const msgClass = (type) =>
    type === "success"
      ? "text-green-600 bg-green-50 border border-green-200"
      : "text-red-600 bg-red-50 border border-red-200";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-10 max-w-2xl">
        <h2 className="text-3xl font-bold mb-8">الملف الشخصي</h2>

        {/* Avatar + info */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 mb-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-sky-100 dark:bg-sky-900 flex items-center justify-center text-sky-600 text-3xl font-bold select-none">
            {(user?.fullName?.[0] ?? user?.email?.[0] ?? "؟").toUpperCase()}
          </div>
          <div>
            <p className="text-xl font-bold">{user?.fullName || "—"}</p>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              user?.role === "admin"
                ? "bg-purple-100 text-purple-700"
                : "bg-sky-100 text-sky-700"
            }`}>
              {user?.role === "admin" ? "مدير" : "مستخدم"}
            </span>
          </div>
        </div>

        {/* Edit profile */}
        <Section title="تعديل البيانات الشخصية">
          <form onSubmit={handleProfileSubmit} className="flex flex-col gap-4">
            <div className="relative">
              <FaUser className="absolute right-3 top-3.5 text-gray-400" />
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                placeholder="الاسم الكامل"
                className="w-full border rounded-xl pr-10 px-4 py-3 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
                required
              />
            </div>
            <div className="relative">
              <FaPhone className="absolute right-3 top-3.5 text-gray-400" />
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                placeholder="رقم الهاتف"
                className="w-full border rounded-xl pr-10 px-4 py-3 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
            <div className="relative">
              <FaEnvelope className="absolute right-3 top-3.5 text-gray-400" />
              <input
                type="email"
                value={user?.email ?? ""}
                disabled
                className="w-full border rounded-xl pr-10 px-4 py-3 bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600 text-gray-400 cursor-not-allowed"
              />
            </div>

            {profileMsg.text && (
              <p className={`text-sm text-center rounded-lg px-4 py-2 ${msgClass(profileMsg.type)}`}>
                {profileMsg.text}
              </p>
            )}

            <button
              type="submit"
              disabled={profileLoading}
              className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              <FaSave />
              {profileLoading ? "جارٍ الحفظ..." : "حفظ التغييرات"}
            </button>
          </form>
        </Section>

        {/* Change password */}
        <Section title="تغيير كلمة المرور">
          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
            {[
              { key: "currentPassword", placeholder: "كلمة المرور الحالية" },
              { key: "newPassword", placeholder: "كلمة المرور الجديدة" },
              { key: "confirmPassword", placeholder: "تأكيد كلمة المرور الجديدة" },
            ].map(({ key, placeholder }) => (
              <div key={key} className="relative">
                <FaLock className="absolute right-3 top-3.5 text-gray-400" />
                <input
                  type="password"
                  value={passwords[key]}
                  onChange={(e) => setPasswords((p) => ({ ...p, [key]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full border rounded-xl pr-10 px-4 py-3 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  required
                />
              </div>
            ))}

            {passMsg.text && (
              <p className={`text-sm text-center rounded-lg px-4 py-2 ${msgClass(passMsg.type)}`}>
                {passMsg.text}
              </p>
            )}

            <button
              type="submit"
              disabled={passLoading}
              className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              <FaLock />
              {passLoading ? "جارٍ التغيير..." : "تغيير كلمة المرور"}
            </button>
          </form>
        </Section>
      </div>
    </div>
  );
};

export default Profile;
