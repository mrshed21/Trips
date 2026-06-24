import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBus, FaClock, FaMapMarkerAlt, FaChair } from "react-icons/fa";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const TripCard = ({ trip, delay }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={delay}
    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex flex-col gap-3"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-sky-600 font-bold text-lg">
        <FaBus />
        <span>{trip.departureCity}</span>
        <span className="text-gray-400 font-normal">→</span>
        <span>{trip.arrivalCity}</span>
      </div>
      <span className="text-green-600 font-bold text-lg">{trip.price} ل.س</span>
    </div>

    {/* Times */}
    <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300 text-sm">
      <span className="flex items-center gap-1">
        <FaClock className="text-sky-500" />
        انطلاق {trip.departureTime}
      </span>
      <span className="flex items-center gap-1">
        <FaClock className="text-orange-400" />
        وصول {trip.arrivalTime}
      </span>
    </div>

    {/* Date & seats */}
    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
      <span className="flex items-center gap-1">
        <FaMapMarkerAlt className="text-red-400" />
        {new Date(trip.departureDate).toLocaleDateString("ar-SY", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>
      <span className="flex items-center gap-1">
        <FaChair className="text-purple-400" />
        {trip.availableSeats} مقعد متاح
      </span>
    </div>

    <Link
      to={`/Det/${trip._id}`}
      className="mt-auto bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white text-center py-2 rounded-lg font-semibold transition-all duration-200"
    >
      عرض التفاصيل
    </Link>
  </div>
);

const Trips = () => {
  const { isAuthenticated } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    api
      .get("/trips?page=1&limit=4")
      .then((res) => setTrips(res.data?.trips ?? res.data ?? []))
      .catch(() => setError("تعذّر تحميل الرحلات، حاول مجدداً."))
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  return (
    <div className="mt-14 mb-12">
      {/* Header */}
      <div className="text-center mb-10 max-w-[600px] mx-auto">
        <p data-aos="fade-up" className="text-3xl text-sky-600">
          رحلاتنا بين المحافظات
        </p>
        <h1 data-aos="fade-up" className="text-3xl font-bold">
          احجز تذكرتك بسهولة وسافر بأمان وراحة
        </h1>
        <p data-aos="fade-up" className="text-xl text-gray-600 dark:text-gray-300">
          نوفر رحلات بولمان حديثة ومكيفة تربط بين مختلف المحافظات مع إمكانية
          الحجز الإلكتروني السريع في أي وقت.
        </p>
      </div>

      {/* Body */}
      {loading && (
        <div className="flex justify-center py-16">
          <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <p className="text-center text-red-500 py-8">{error}</p>
      )}

      {/* Guest prompt */}
      {!loading && !isAuthenticated && (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <p className="text-xl text-gray-600 dark:text-gray-300">
            سجّل دخولك لعرض الرحلات المتاحة والحجز فوراً
          </p>
          <div className="flex gap-4">
            <Link
              to="/login"
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              تسجيل الدخول
            </Link>
            <Link
              to="/register"
              className="border border-sky-600 text-sky-600 hover:bg-sky-50 dark:hover:bg-gray-800 font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              إنشاء حساب
            </Link>
          </div>
        </div>
      )}

      {!loading && isAuthenticated && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-4">
          {trips.map((trip, i) => (
            <TripCard key={trip._id} trip={trip} delay={i * 100} />
          ))}
        </div>
      )}

      {/* View all */}
      <div className="flex justify-center mt-10">
        <Link
          to="/Details"
          className="bg-gradient-to-br from-blue-700 to-sky-500 hover:from-blue-800 text-center text-xl cursor-pointer text-white py-4 px-8 rounded-xl transition-all duration-200"
        >
          المزيد من الرحلات
        </Link>
      </div>
    </div>
  );
};

export default Trips;
