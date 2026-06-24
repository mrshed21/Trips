import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaBus, FaClock, FaMapMarkerAlt, FaCalendarAlt, FaChair, FaArrowRight } from "react-icons/fa";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [trip, setTrip] = useState(null);
  const [loadingTrip, setLoadingTrip] = useState(true);
  const [seats, setSeats] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    api
      .get(`/trips/${id}`)
      .then((res) => setTrip(res.data?.trip ?? res.data ?? res))
      .catch(() => setError("تعذّر تحميل بيانات الرحلة."))
      .finally(() => setLoadingTrip(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await api.post("/bookings", { tripId: id, seats: Number(seats) });
      setSuccess(true);
    } catch (err) {
      setError(err?.response?.data?.message || "حدث خطأ أثناء الحجز، حاول مجدداً.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingTrip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error && !trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-lg">{error}</p>
        <Link to="/Details" className="text-sky-600 underline">العودة للرحلات</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-10 text-center max-w-md w-full">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-2 dark:text-white">تم تأكيد الحجز!</h2>
          <p className="text-gray-500 mb-2">
            {trip?.departureCity} → {trip?.arrivalCity}
          </p>
          <p className="text-gray-500 mb-6">
            عدد المقاعد: <span className="font-bold text-sky-600">{seats}</span> |
            الإجمالي: <span className="font-bold text-green-600">{trip?.price * seats} ل.س</span>
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate("/my-bookings")}
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              عرض حجوزاتي
            </button>
            <button
              onClick={() => navigate("/")}
              className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 py-3 rounded-xl transition-colors dark:text-white"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  const total = trip ? trip.price * seats : 0;
  const formattedDate = trip
    ? new Date(trip.departureDate).toLocaleDateString("ar-SY", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
      })
    : "";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-white">
      {/* Top bar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm px-6 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate(`/Det/${id}`)}
          className="flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold"
        >
          <FaArrowRight />
          تفاصيل الرحلة
        </button>
        <span className="text-gray-400">/</span>
        <span className="font-semibold">تأكيد الحجز</span>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-8">تأكيد الحجز</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trip summary */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 flex flex-col gap-4">
            <h3 className="text-xl font-bold border-b pb-3 dark:border-gray-600">ملخص الرحلة</h3>

            <div className="flex items-center gap-2 text-sky-600 font-bold text-lg">
              <FaBus />
              <span>{trip?.departureCity}</span>
              <span className="text-gray-400 font-normal">→</span>
              <span>{trip?.arrivalCity}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <FaClock className="text-sky-500" />
                <span>انطلاق: <b>{trip?.departureTime}</b></span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <FaClock className="text-orange-400" />
                <span>وصول: <b>{trip?.arrivalTime}</b></span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 col-span-2">
                <FaCalendarAlt className="text-purple-400" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <FaChair className="text-green-400" />
                <span>متاح: <b>{trip?.availableSeats ?? trip?.totalSeats} مقعد</b></span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <FaMapMarkerAlt className="text-red-400" />
                <span>السعر: <b>{trip?.price} ل.س / مقعد</b></span>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="border-t pt-4 dark:border-gray-600 mt-auto">
              <div className="flex justify-between text-gray-600 dark:text-gray-300 mb-2">
                <span>{trip?.price} ل.س × {seats} مقعد</span>
                <span>{total} ل.س</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>الإجمالي</span>
                <span className="text-green-600">{total} ل.س</span>
              </div>
            </div>
          </div>

          {/* Booking form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
            <h3 className="text-xl font-bold border-b pb-3 mb-4 dark:border-gray-600">بيانات الحجز</h3>

            {/* User info (read-only) */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-5 text-sm text-gray-600 dark:text-gray-300">
              <p className="font-semibold text-gray-800 dark:text-white mb-1">{user?.fullName}</p>
              <p>{user?.email}</p>
              {user?.phone && <p>{user?.phone}</p>}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  عدد المقاعد
                </label>
                <input
                  type="number"
                  min="1"
                  max={trip?.availableSeats ?? trip?.totalSeats ?? 99}
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 text-lg dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">
                  الحد الأقصى المتاح: {trip?.availableSeats ?? trip?.totalSeats} مقعد
                </p>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-sm text-center"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || (trip?.availableSeats ?? trip?.totalSeats) === 0}
                className="bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all text-lg mt-2"
              >
                {submitting ? "جارٍ تأكيد الحجز..." : `تأكيد الحجز — ${total} ل.س`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
