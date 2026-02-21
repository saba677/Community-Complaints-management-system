# Quick Start Guide

## Step-by-Step Instructions to Run the Project

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB Compass, connect to:
```
mongodb://localhost:27017
```

### Step 4: Start Backend Server

```bash
cd backend
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected Successfully
Default admin created successfully
Email: admin@gmail.com
Password: admin123
```

### Step 5: Start Frontend (Open New Terminal)

```bash
cd frontend
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

### Step 6: Access the Application

Open your browser and go to: `http://localhost:3000`

### Step 7: Login as Admin

- Email: `admin@gmail.com`
- Password: `admin123`

### Step 8: Test the Application

1. **As Admin:**
   - Create staff accounts
   - View all complaints
   - Assign complaints to staff

2. **As Resident:**
   - Register a new account
   - Login
   - Submit complaints
   - Track complaint status

3. **As Staff:**
   - Login with staff credentials
   - View assigned complaints
   - Update complaint status

## Common Commands

### Backend
```bash
cd backend
npm start          # Start server
npm run dev        # Start with nodemon (auto-restart)
```

### Frontend
```bash
cd frontend
npm run dev        # Start development server
npm run build      # Build for production
```

## Ports Used

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`
- MongoDB: `mongodb://localhost:27017`

## Default Accounts

**Admin:**
- Email: admin@gmail.com
- Password: admin123

**Note:** Staff accounts must be created by admin. Residents can self-register.

## Testing Flow

1. Login as Admin → Create Staff
2. Logout → Register as Resident
3. Login as Resident → Submit Complaint
4. Logout → Login as Admin → Assign Complaint to Staff
5. Logout → Login as Staff → Update Complaint Status
6. Logout → Login as Resident → View Updated Status

## Troubleshooting

**MongoDB not connecting?**
- Start MongoDB service
- Check if MongoDB is running on port 27017

**Port already in use?**
- Kill the process using the port
- Or change port in configuration files

**Dependencies error?**
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## Project is Ready! 🎉

Your Community Complaint Management System is now running and ready to use!
