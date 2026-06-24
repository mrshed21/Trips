import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBus, FaClock, FaCalendarAlt, FaChair, FaTimesCircle } from "react-icons/fa";
import api from "../../services/api";

const STATUS_MAP = {
  confirmed: { label: "مؤكد", cls: "bg-green-100 text-green-700" },
  cancelled: { label: "ملغى", cls: "bg-red-100 text-red-600" },
  completed: { label: "مكتمل", cls: "bg-gray-100 text-gray-600" },
  pending:   { label: "قيد الانتظار", cls: "bg-yellow-100 text-yellow-700" },
};

const BookingCard = ({ booking, onCancel }) => {
  const trip = booking.trip;
  const status = STATUS_MAP[booking.status] ?? { label: booking.status, cls: "bg-gray-100 text-gray-600" };
  const formattedDate = trip?.departureDate
    ? new Date(trip.departureDate).toLocaleDateString("ar-SY", {
        year: "numeric", month: "long", day: "numeric",
      })
    : "—";

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sky-600 font-bold text-lg">
          <FaBus />
          <span>{trip?.departureCity ?? "—"}</span>
          <span className="text-gray-400 font-normal">→</span>
          <span>{trip?.arrivalCity ?? "—"}</span>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${status.cls}`}>
          {status.label}
        </span>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
        <span className="flex items-center gap-1">
          <FaCalendarAlt className="text-purple-400" /> {formattedDate}
        </span>
        <span className="flex items-center gap-1">
          <FaClock className="text-sky-500" /> {trip?.departureTime ?? "—"}
        </span>
        <span className="flex items-center gap-1">
          <FaChair className="text-green-500" /> {booking.seats} مقعد
        </span>
        <span className="font-semibold text-green-600">
          {booking.totalPrice} ل.س
        </span>
      </div>

      {/* Actions */}
      {booking.status === "confirmed" && (
        <button
          onClick={() => onCancel(booking._id)}
          className="flex items-center justify-center gap-2 border border-red-400 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 py-2 rounded-lg text-sm font-semibold transition-colors mt-1"
        >
          <FaTimesCircle /> إلغاء الحجز
        </button>
      )}
    </div>
  );
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = (p = 1) => {
    setLoading(true);
    api
      .get(`/bookings/my-bookings?page=${p}&limit=6`)
      .then((res) => {
        const data = res.data ?? res;
        setBookings(data.bookings ?? []);
        setTotalPages(data.pagination?.pages ?? 1);
      })
      .catch(() => setError("تعذّر تحميل الحجوزات."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBookings(page);
    window.scrollTo(0, 0);
  }, [page]);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("هل أنت متأكد من إلغاء هذا الحجز؟")) return;
    setCancellingId(bookingId);
    try {
      await api.patch(`/bookings/${bookingId}/cancel`);
      setBookings((prev) =>
        prev.map((b) => b._id === bookingId ? { ...b, status: "cancelled" } : b)
      );
    } catch (err) {
      alert(err?.response?.data?.message || "فشل الإلغاء، حاول مجدداً.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">حجوزاتي</h2>
          <Link
            to="/Details"
            className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-5 py-2 rounded-xl transition-colors text-sm"
          >
            حجز رحلة جديدة
          </Link>
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && <p className="text-center text-red-500 py-10">{error}</p>}

        {!loading && !error && bookings.length === 0 && (
          <div className="text-center py-20">
            <FaBus className="text-gray-300 text-6xl mx-auto mb-4" />
            <p className="text-xl text-gray-500 mb-6">لا توجد حجوزات بعد</p>
            <Link
              to="/Details"
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
            >
              ابحث عن رحلة الآن
            </Link>
          </div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {bookings.map((b) => (
                <BookingCard
                  key={b._id}
                  booking={b}
                  onCancel={cancellingId ? () => {} : handleCancel}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border disabled:opacity-40 hover:bg-sky-50 dark:hover:bg-gray-700 transition-colors"
                >
                  السابق
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      p === page ? "bg-sky-600 text-white border-sky-600" : "hover:bg-sky-50 dark:hover:bg-gray-700"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-lg border disabled:opacity-40 hover:bg-sky-50 dark:hover:bg-gray-700 transition-colors"
                >
                  التالي
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
