# 🚀 FINAL SETUP INSTRUCTIONS

## ⚠️ IMPORTANT: Fix MongoDB Connection String

Your MongoDB password contains a special character `@` which needs to be URL-encoded.

### Step 1: Update backend/.env File

Open `backend/.env` and replace the MONGODB_URI line with this (note the `%40` instead of `@`):

```
MONGODB_URI=mongodb+srv://unzil0889_db_user:unzil%401234@cluster0.peguuxk.mongodb.net/communityComplaintDB?retryWrites=true&w=majority
```

**OR** simply copy the content from `backend/.env.production` to `backend/.env`

### Step 2: Start Backend Server

Open a **NEW terminal** and run:
```bash
cd backend
npm start
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected Successfully
Default admin created successfully
Email: admin@gmail.com
Password: admin123
```

**If you see an error**, please share the exact error message.

### Step 3: Start Frontend Server

Open **ANOTHER terminal** and run:
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:3000/
```

### Step 4: Access the Application

Open your browser and go to: **http://localhost:3000**

**Login with:**
- Email: `admin@gmail.com`
- Password: `admin123`

### Step 5: Test the Application (Optional)

Once both servers are running, you can run the test suite:
```bash
node test-api.js
```

All 16 tests should pass if everything is configured correctly.

---

## 🎯 Quick Checklist

- [ ] Updated `backend/.env` with encoded password (`%40` instead of `@`)
- [ ] Backend server running (Terminal 1)
- [ ] Frontend server running (Terminal 2)
- [ ] Can access http://localhost:3000
- [ ] Can login with admin@gmail.com / admin123

---

## 🐛 Troubleshooting

### Error: "MongooseServerSelectionError"
**Solution:** The password in your connection string needs URL encoding. Replace `@` with `%40`

### Error: "Port 5000 already in use"
**Solution:** Another app is using port 5000. Change PORT in `.env` to 5001 or kill the process using port 5000

### Error: "Cannot find module"
**Solution:** Run `npm install` in the backend or frontend directory

### Frontend shows blank page
**Solution:** Check browser console for errors. Make sure backend is running on port 5000

---

## 📝 Summary

**Your MongoDB Connection String (Corrected):**
```
mongodb+srv://unzil0889_db_user:unzil%401234@cluster0.peguuxk.mongodb.net/communityComplaintDB?retryWrites=true&w=majority
```

The key change: `unzil@1234` → `unzil%401234` (@ encoded as %40)

After updating the .env file and starting both servers, your application will be fully functional!
