📘 API BLUEPRINT — Bus Trip Booking System

Single Source of Truth for all frontend API integrations
All frontend requests MUST follow this document strictly.

🌐 Base Configuration
Base URL:
http://localhost:5000/api
🔐 Authentication Rules
All protected routes require:
Authorization: Bearer <token>
Token is returned from:
POST /auth/login
POST /auth/register
📦 Response Format (IMPORTANT)
✅ Success Response
{
  "success": true,
  "message": "string",
  "data": {},
  "meta": {}
}
❌ Error Response
{
  "success": false,
  "message": "error message"
}

👉 Frontend MUST always use:

response.data
🔐 AUTH MODULE
Register
POST /auth/register
Body
{
  "fullName": "string",
  "phone": "string",
  "email": "string",
  "password": "string"
}
Login
POST /auth/login
Body
{
  "email": "string",
  "password": "string"
}
Get Current User
GET /auth/me
Update Profile
PATCH /auth/update-profile
Change Password
PATCH /auth/change-password
👥 USERS MODULE (ADMIN ONLY)
Get Users
GET /users?page=&limit=&search=&role=&isActive=
Get User By ID
GET /users/:id
Create User
POST /users
Update User
PATCH /users/:id
Delete User
DELETE /users/:id
Toggle User Status
PATCH /users/:id/toggle-status
🚌 TRIPS MODULE
Get Trips (User/Admin)
GET /trips?page=&limit=&departureCity=&arrivalCity=&date=
Get Trip By ID
GET /trips/:id
Create Trip (ADMIN)
POST /trips
Body
{
  "departureCity": "string",
  "arrivalCity": "string",
  "departureDate": "YYYY-MM-DD",
  "departureTime": "HH:mm",
  "arrivalTime": "HH:mm",
  "price": 0,
  "totalSeats": 0,
  "description": "string"
}
Update Trip (ADMIN)
PATCH /trips/:id
Delete Trip (ADMIN)
DELETE /trips/:id
🎫 BOOKINGS MODULE
Create Booking (USER)
POST /bookings
Body
{
  "tripId": "string",
  "seats": 1
}
My Bookings
GET /bookings/my-bookings?page=&limit=
Cancel Booking
PATCH /bookings/:id/cancel
Get All Bookings (ADMIN)
GET /bookings?page=&limit=&status=&tripId=
Booking Stats (ADMIN)
GET /bookings/stats
🧠 FRONTEND RULES (CRITICAL)
1. API Calls
MUST use src/services/api.js
NEVER use fetch directly
NEVER hardcode URLs
2. Authentication
Token stored in AuthContext + localStorage
Must be attached automatically via axios interceptor
3. Data Access

Always assume:

const res = await api.get("/trips");
const trips = res.data;
4. Role Handling
user.role === "admin"
5. Route Protection
/Dashboard → Admin only
Booking pages → Auth required
🚫 FORBIDDEN IN FRONTEND
❌ Hardcoded API URLs
❌ Multiple API bases
❌ fetch() usage
❌ Direct localStorage auth logic scattered
❌ Assuming raw arrays from API
🧱 ARCHITECTURE RULE
Frontend UI
   ↓
services/api.js (axios instance)
   ↓
Backend /api/*
   ↓
Response { success, data }
