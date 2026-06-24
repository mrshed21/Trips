# خارطة مهام ربط الفرونت اند بالباك اند

**API Base URL:** `https://trips-back-api.vercel.app/api` (من `.env` → `VITE_API_URL`)

---

## المرحلة 1 — المصادقة (Auth) ✅ مكتملة

- [x] إنشاء `src/api/axiosInstance.js` — re-export للـ instance الموحد
- [x] إنشاء `src/services/api.js` — axios instance مع interceptors (token + 401 handler)
- [x] `src/context/AuthContext.jsx` — كان موجوداً ومكتملاً (user, token, login, logout, setUser)
- [x] إعادة بناء `src/components/login/Register.jsx` — ربط بـ `POST /api/auth/register`
- [x] `src/components/login/Login.jsx` — كان موجوداً ومكتملاً، ربط بـ `POST /api/auth/login`
- [x] `ProtectedRoute` و`AdminRoute` — كانا جاهزين ويقرآن من `AuthContext`
- [x] الـ Navbar — كان يحتوي على زر تسجيل الخروج وعرض اسم المستخدم

---

## المرحلة 2 — عرض الرحلات ✅ مكتملة

- [x] ربط `src/components/Trips/Trips.jsx` بـ `GET /api/trips?limit=4` — بطاقات حديثة مع loading
- [x] ربط `src/components/Trips/Details.jsx` بـ `GET /api/trips` — قائمة كاملة
- [x] إضافة فلاتر بحث (مدينة المغادرة، مدينة الوصول، التاريخ) في Details.jsx
- [x] إضافة Pagination كاملة في Details.jsx
- [x] ربط `src/components/Trips/DetSlug.jsx` بـ `GET /api/trips/:id` — تفاصيل رحلة فردية
- [x] تحديث الروابط لتستخدم `trip._id` بدل `brand`
- [x] زر "احجز الآن" يوجه لـ `/booking/:id` (جاهز للمرحلة 3)

---

## المرحلة 3 — الحجز والملف الشخصي ✅ مكتملة

- [x] بناء `src/components/Booking/BookingPage.jsx` — ربط بـ `POST /api/bookings` مع ملخص الرحلة والسعر الإجمالي
- [x] بناء `src/components/Profile/Profile.jsx` — `PATCH /api/auth/update-profile` + `PATCH /api/auth/change-password`
- [x] بناء `src/components/Profile/MyBookings.jsx` — `GET /api/bookings/my-bookings` مع pagination
- [x] إلغاء الحجز — `PATCH /api/bookings/:id/cancel`
- [x] إضافة روابط "حجوزاتي" و"ملفي الشخصي" في الـ Navbar
- [x] تسجيل مسار `/booking/:id` في Router.jsx محمي بـ ProtectedRoute

---

## المرحلة 4 — داشبورد الأدمن ✅ مكتملة

- [x] إعادة بناء `DataContext.jsx` — جلب users/trips/stats من API الصحيح
- [x] إعادة بناء `Sidebar.jsx` — عربي كامل مع logout من AuthContext
- [x] `MainDashboard.jsx` — صفحة إحصائيات رئيسية (users/trips/bookings/revenue)
- [x] `UsersList.jsx` — ربط بـ `GET /api/users` + حذف + toggle-status
- [x] `AddNewUser.jsx` — ربط بـ `POST /api/users`
- [x] `UpdateUser.jsx` — ربط بـ `PATCH /api/users/:id`
- [x] `ProductsList.jsx` → إدارة الرحلات — `GET /api/trips` + حذف
- [x] `AddNewProduct.jsx` → إضافة رحلة — `POST /api/trips`
- [x] `UpdateProduct.jsx` → تعديل رحلة — `PATCH /api/trips/:id`

---

## ملاحظات تقنية

| الملف | الدور |
|-------|-------|
| `src/api/axiosInstance.js` | axios موحد — يضيف التوكن تلقائياً لكل طلب |
| `src/context/AuthContext.jsx` | حالة المستخدم العالمية (user, token, login, logout) |
| `src/components/ProtectedRoute.jsx` | يحمي مسارات المستخدم العادي |
| `src/components/AdminRoute.jsx` | يحمي مسارات الأدمن |

**استجابة API الموحدة:**
```json
{ "success": true, "data": { ... } }
{ "success": false, "message": "..." }
```
