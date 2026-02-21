# Community Complaint Management System - MERN Stack

A complete MERN Stack application for managing community complaints with role-based access control.

## Features

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access (Admin, Staff, Resident)
  - Protected routes

- **Resident Features**
  - Register and login
  - Submit complaints (Sanitation, Water, Electricity)
  - View complaint history
  - Track complaint status

- **Staff Features**
  - Login with staff credentials
  - View assigned complaints
  - Update complaint status (Pending, In Progress, Resolved)

- **Admin Features**
  - Login with admin credentials
  - Dashboard with statistics
  - Create staff accounts
  - View all complaints
  - Assign complaints to staff
  - Manage staff members

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs
- CORS

### Frontend
- React.js (Vite)
- React Router DOM
- Axios
- CSS

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Compass)
- npm or yarn

## Installation & Setup

### 1. Clone or Extract the Project

```bash
cd unzil
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the backend server
npm start
```

The backend server will run on `http://localhost:5000`

**Default Admin Account:**
- Email: admin@gmail.com
- Password: admin123

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. MongoDB Setup

Make sure MongoDB is running on your system:

```bash
# Start MongoDB (if not running)
mongod
```

Or use MongoDB Compass and connect to:
```
mongodb://localhost:27017/communityComplaintDB
```

## Usage

### 1. Admin Login
- Go to `http://localhost:3000`
- Login with:
  - Email: admin@gmail.com
  - Password: admin123
- Create staff accounts
- View and assign complaints

### 2. Staff Login
- Login with staff credentials created by admin
- View assigned complaints
- Update complaint status

### 3. Resident Registration & Login
- Click "Register as Resident"
- Fill in the registration form
- Login with your credentials
- Submit complaints
- Track complaint status

## Project Structure

```
unzil/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── defaultAdmin.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── staffController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   ├── staffRoutes.js
│   │   └── adminRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── PrivateRoute.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── ResidentDashboard.jsx
    │   │   ├── StaffDashboard.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register resident
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get user profile

### Complaints (Resident)
- POST `/api/complaints` - Create complaint
- GET `/api/complaints/my-complaints` - Get user's complaints

### Staff
- GET `/api/staff/assigned-complaints` - Get assigned complaints
- PUT `/api/complaints/:id/status` - Update complaint status

### Admin
- POST `/api/admin/staff` - Create staff
- GET `/api/admin/staff` - Get all staff
- DELETE `/api/admin/staff/:id` - Delete staff
- GET `/api/admin/complaints` - Get all complaints
- PUT `/api/admin/complaints/:id/assign` - Assign complaint
- GET `/api/admin/dashboard-stats` - Get dashboard statistics

## Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (resident/staff/admin),
  timestamps: true
}
```

### Complaint Model
```javascript
{
  title: String,
  description: String,
  category: String (sanitation/water/electricity),
  status: String (Pending/In Progress/Resolved),
  user: ObjectId (ref: User),
  staff: ObjectId (ref: User),
  timestamps: true
}
```

## Default Credentials

**Admin:**
- Email: admin@gmail.com
- Password: admin123

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MongoDB URI in `.env` file
- Verify MongoDB is accessible at `mongodb://localhost:27017`

### Port Already in Use
- Backend: Change PORT in `.env` file
- Frontend: Change port in `vite.config.js`

### CORS Issues
- Ensure backend CORS is configured correctly
- Check API_URL in `frontend/src/services/api.js`

## Notes

- This is a semester project with beginner-friendly code
- All passwords are hashed using bcryptjs
- JWT tokens expire in 30 days
- Default admin is created automatically on server start
- MongoDB data persists in `communityComplaintDB` database

## License

This project is for educational purposes.
