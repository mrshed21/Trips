import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaBus, FaClock, FaMapMarkerAlt, FaChair, FaSearch } from "react-icons/fa";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const Details = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [filters, setFilters] = useState({
    departureCity: "",
    arrivalCity: "",
    date: "",
  });

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const LIMIT = 9;

  const fetchTrips = useCallback(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");

    const params = new URLSearchParams({ page, limit: LIMIT });
    if (filters.departureCity) params.append("departureCity", filters.departureCity);
    if (filters.arrivalCity) params.append("arrivalCity", filters.arrivalCity);
    if (filters.date) params.append("date", filters.date);

    api
      .get(`/trips?${params.toString()}`)
      .then((res) => {
        const data = res.data ?? res;
        setTrips(data.trips ?? data ?? []);
        setTotalPages(data.pagination?.pages ?? 1);
      })
      .catch(() => setError("تعذّر تحميل الرحلات، حاول مجدداً."))
      .finally(() => setLoading(false));
  }, [page, filters]);

  useEffect(() => {
    fetchTrips();
    window.scrollTo(0, 0);
  }, [fetchTrips]);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchTrips();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-white">
      {/* Top bar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm px-6 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold"
        >
          <FaArrowRight />
          الرئيسية
        </button>
        <span className="text-gray-400">/</span>
        <span className="font-semibold">الرحلات المتوفرة</span>
      </div>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">جميع الرحلات</h2>

        {/* Search / Filter */}
        <form
          onSubmit={handleSearch}
          className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 mb-8 grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <input
            name="departureCity"
            value={filters.departureCity}
            onChange={handleFilterChange}
            placeholder="مدينة المغادرة"
            className="border rounded-lg px-3 py-2 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <input
            name="arrivalCity"
            value={filters.arrivalCity}
            onChange={handleFilterChange}
            placeholder="مدينة الوصول"
            className="border rounded-lg px-3 py-2 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <input
            name="date"
            type="date"
            value={filters.date}
            onChange={handleFilterChange}
            className="border rounded-lg px-3 py-2 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg py-2 transition-colors"
          >
            <FaSearch />
            بحث
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && <p className="text-center text-red-500 py-10 text-lg">{error}</p>}

        {/* Guest prompt */}
        {!loading && !isAuthenticated && (
          <div className="flex flex-col items-center gap-5 py-20 text-center">
            <FaBus className="text-sky-400 text-5xl" />
            <p className="text-2xl font-semibold text-gray-700 dark:text-gray-200">
              سجّل دخولك لعرض جميع الرحلات المتاحة
            </p>
            <p className="text-gray-500">تحتاج إلى حساب للبحث عن الرحلات وحجز تذاكرك</p>
            <div className="flex gap-4">
              <Link
                to="/login"
                className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
              >
                تسجيل الدخول
              </Link>
              <Link
                to="/register"
                className="border border-sky-600 text-sky-600 hover:bg-sky-50 dark:hover:bg-gray-800 font-semibold px-8 py-3 rounded-xl transition-colors"
              >
                إنشاء حساب جديد
              </Link>
            </div>
          </div>
        )}

        {/* Empty */}
        {!loading && isAuthenticated && !error && trips.length === 0 && (
          <p className="text-center text-gray-500 py-16 text-lg">
            لا توجد رحلات متاحة بهذه المعايير.
          </p>
        )}

        {/* Cards */}
        {!loading && isAuthenticated && !error && trips.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sky-600 font-bold text-lg">
                    <FaBus />
                    <span>{trip.departureCity}</span>
                    <span className="text-gray-400 font-normal">→</span>
                    <span>{trip.arrivalCity}</span>
                  </div>
                  <span className="text-green-600 font-bold text-lg">{trip.price} ل.س</span>
                </div>

                <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex items-center gap-1">
                    <FaClock className="text-sky-500" />
                    {trip.departureTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="text-orange-400" />
                    {trip.arrivalTime}
                  </span>
                </div>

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
                    {trip.availableSeats} مقعد
                  </span>
                </div>

                {trip.description && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                    {trip.description}
                  </p>
                )}

                <Link
                  to={`/Det/${trip._id}`}
                  className="mt-auto bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 text-white text-center py-2 rounded-lg font-semibold transition-all"
                >
                  عرض التفاصيل والحجز
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {isAuthenticated && totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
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
                  p === page
                    ? "bg-sky-600 text-white border-sky-600"
                    : "hover:bg-sky-50 dark:hover:bg-gray-700"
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
      </div>
    </div>
  );
};

export default Details;
