# MongoDB Installation Guide for Windows

## Option 1: Install MongoDB Community Server (Recommended)

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0 or higher)
   - Platform: Windows
   - Package: MSI
3. Click "Download"

### Step 2: Install MongoDB
1. Run the downloaded `.msi` file
2. Choose "Complete" installation
3. **IMPORTANT:** Check "Install MongoDB as a Service"
4. **IMPORTANT:** Check "Install MongoDB Compass" (GUI tool)
5. Click "Next" and complete installation

### Step 3: Verify Installation
Open Command Prompt or PowerShell and run:
```bash
mongod --version
```

You should see MongoDB version information.

### Step 4: Start MongoDB Service
MongoDB should start automatically as a service. To verify:

**Option A: Using Services (GUI)**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Look for "MongoDB" service
4. Make sure Status is "Running"
5. If not running, right-click and select "Start"

**Option B: Using Command Line (Run as Administrator)**
```bash
net start MongoDB
```

### Step 5: Verify MongoDB is Running
Open Command Prompt and run:
```bash
mongosh
```

You should see MongoDB shell. Type `exit` to quit.

---

## Option 2: Use MongoDB Atlas (Cloud - Free Tier)

If you don't want to install MongoDB locally, you can use MongoDB Atlas (cloud database):

### Step 1: Create Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for free account

### Step 2: Create Cluster
1. Choose "Free" tier (M0)
2. Select a cloud provider and region
3. Click "Create Cluster"

### Step 3: Setup Database Access
1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username and password
4. Set privileges to "Read and write to any database"

### Step 4: Setup Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Confirm

### Step 5: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password

### Step 6: Update Backend .env File
Replace the MongoDB URI in `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/communityComplaintDB?retryWrites=true&w=majority
```

---

## After MongoDB is Installed/Configured

### Start the Application

**Terminal 1 (Backend):**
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

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:3000/
```

### Access the Application
Open browser: http://localhost:3000

**Default Admin Login:**
- Email: admin@gmail.com
- Password: admin123

---

## Troubleshooting

### Error: "MongoServerError: Authentication failed"
- Check your MongoDB username and password
- Make sure MongoDB service is running

### Error: "connect ECONNREFUSED 127.0.0.1:27017"
- MongoDB service is not running
- Start MongoDB service (see Step 4 above)

### Error: "MongooseServerSelectionError"
- MongoDB is not installed or not running
- Check if MongoDB service is active in services.msc

### Port 5000 Already in Use
- Another application is using port 5000
- Change PORT in backend/.env to another port (e.g., 5001)
- Update frontend/src/services/api.js baseURL accordingly

### Port 3000 Already in Use
- Another application is using port 3000
- Vite will automatically suggest another port (e.g., 3001)
- Use the suggested port

---

## Quick Test After Setup

Run this command to test if MongoDB is accessible:
```bash
node test-api.js
```

All 16 tests should pass if everything is configured correctly.

---

## MongoDB Compass (GUI Tool)

If you installed MongoDB Compass:
1. Open MongoDB Compass
2. Connection string: `mongodb://localhost:27017`
3. Click "Connect"
4. You should see your databases including `communityComplaintDB`

This allows you to view and manage your data visually.
