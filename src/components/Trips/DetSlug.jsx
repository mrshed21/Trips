import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBus,
  FaClock,
  FaMapMarkerAlt,
  FaChair,
  FaCalendarAlt,
} from "react-icons/fa";
import api from "../../services/api";

const InfoBadge = ({ icon, label, value }) => (
  <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-3">
    <span className="text-sky-500 text-lg">{icon}</span>
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="font-semibold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

const DetSlug = () => {
  const { brand: id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    api
      .get(`/trips/${id}`)
      .then((res) => setTrip(res.data?.trip ?? res.data ?? res))
      .catch(() => setError("تعذّر تحميل بيانات الرحلة."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-lg">{error || "الرحلة غير موجودة."}</p>
        <Link to="/Details" className="text-sky-600 underline">
          العودة إلى قائمة الرحلات
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(trip.departureDate).toLocaleDateString("ar-SY", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-white">
      {/* Top bar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm px-6 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/Details")}
          className="flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold"
        >
          <FaArrowRight />
          الرحلات
        </button>
        <span className="text-gray-400">/</span>
        <span className="font-semibold">
          {trip.departureCity} ← {trip.arrivalCity}
        </span>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Title card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3 text-2xl font-bold text-sky-700">
              <FaBus />
              <span>{trip.departureCity}</span>
              <span className="text-gray-400 font-normal text-xl">→</span>
              <span>{trip.arrivalCity}</span>
            </div>
            <div className="text-3xl font-bold text-green-600">
              {trip.price} ل.س
            </div>
          </div>

          {/* Info badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <InfoBadge icon={<FaClock />} label="وقت الانطلاق" value={trip.departureTime} />
            <InfoBadge icon={<FaClock />} label="وقت الوصول" value={trip.arrivalTime} />
            <InfoBadge icon={<FaCalendarAlt />} label="تاريخ الرحلة" value={formattedDate} />
            <InfoBadge icon={<FaChair />} label="المقاعد المتاحة" value={`${trip.availableSeats ?? trip.totalSeats} / ${trip.totalSeats}`} />
            <InfoBadge icon={<FaMapMarkerAlt />} label="المغادرة" value={trip.departureCity} />
            <InfoBadge icon={<FaMapMarkerAlt />} label="الوصول" value={trip.arrivalCity} />
          </div>

          {trip.description && (
            <p className="mt-6 text-gray-600 dark:text-gray-300 text-base leading-relaxed border-t pt-4">
              {trip.description}
            </p>
          )}

          {/* Status badge */}
          <div className="mt-4">
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                trip.status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {trip.status === "active" ? "متاحة للحجز" : "غير متاحة"}
            </span>
          </div>
        </div>

        {/* Booking CTA — wired up in Phase 3 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 text-center">
          <h3 className="text-xl font-bold mb-2">هل أنت مستعد للسفر؟</h3>
          <p className="text-gray-500 mb-6">
            احجز مقعدك الآن قبل نفاد الأماكن المتاحة.
          </p>
          <Link
            to={`/booking/${trip._id}`}
            className={`inline-block px-10 py-3 rounded-xl text-white font-bold text-lg transition-all ${
              trip.status === "active" && (trip.availableSeats ?? trip.totalSeats) > 0
                ? "bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700"
                : "bg-gray-400 cursor-not-allowed pointer-events-none"
            }`}
          >
            {(trip.availableSeats ?? trip.totalSeats) > 0 ? "احجز الآن" : "لا توجد مقاعد متاحة"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DetSlug;