# 🚀 Running Your Ecommerce Application

## Current Status

✅ **Frontend**: Running on http://localhost:5174/
❌ **Backend**: Waiting for MongoDB to be installed/started
❌ **Database**: MongoDB not detected

## Quick Setup Steps

### Step 1: Install MongoDB (Choose One Option)

#### Option A: MongoDB Community Server (Local Development)

1. **Download MongoDB**:
   ```
   https://www.mongodb.com/try/download/community
   ```
   - Select: Windows
   - Version: Latest (7.0+)
   - Package: MSI

2. **Install MongoDB**:
   - Run the downloaded installer
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Run service as Network Service user"
   - Click "Install"

3. **Verify Installation**:
   ```powershell
   mongod --version
   ```

4. **Start MongoDB** (if not auto-started):
   ```powershell
   net start MongoDB
   ```

#### Option B: MongoDB Atlas (Cloud - Free)

1. **Create Account**:
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create Cluster**:
   - Choose "Free" tier (M0)
   - Select region closest to you
   - Click "Create Cluster"

3. **Setup Database Access**:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Create username and password
   - Set permissions to "Read and write to any database"

4. **Setup Network Access**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Confirm

5. **Get Connection String**:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your actual password

6. **Update Backend .env**:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```

### Step 2: Start Backend Server

Once MongoDB is running:

```powershell
# Navigate to backend
cd "d:\programming\Ecommerce Web MERN\backend"

# Import sample data (first time only)
npm run data:import

# Start the backend server
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost (or your Atlas cluster)
```

### Step 3: Access the Application

1. **Frontend**: http://localhost:5174/
2. **Backend API**: http://localhost:5000/api

### Test Credentials

After running `npm run data:import`:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User:**
- Email: `john@example.com`
- Password: `user123`

## Current Running Services

✅ **Frontend Server**: http://localhost:5174/ (RUNNING)
⏳ **Backend Server**: Waiting for MongoDB
⏳ **Database**: Needs to be installed/started

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: MongoDB is not running. Follow Step 1 above.

### Port Already in Use
```
Port 5000 is already in use
```
**Solution**: Change PORT in `backend/.env` or kill the process using port 5000:
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Module Not Found
```
Cannot find module 'express'
```
**Solution**: Install dependencies:
```powershell
cd backend
npm install
```

## Next Steps

1. ✅ Install MongoDB (see Step 1)
2. ✅ Start MongoDB service
3. ✅ Run `npm run data:import` in backend
4. ✅ Run `npm run dev` in backend
5. ✅ Open http://localhost:5174/ in your browser
6. ✅ Login with test credentials
7. ✅ Explore the application!

## Quick Commands Reference

```powershell
# Check if MongoDB is running
net start | findstr MongoDB

# Start MongoDB (if installed as service)
net start MongoDB

# Backend commands
cd "d:\programming\Ecommerce Web MERN\backend"
npm run data:import    # Import sample data
npm run dev            # Start development server
npm run data:destroy   # Clear all data

# Frontend commands
cd "d:\programming\Ecommerce Web MERN\frontend"
npm run dev            # Start development server (ALREADY RUNNING)
npm run build          # Build for production
```

## MongoDB Installation Verification

After installing MongoDB, verify with:

```powershell
# Check MongoDB version
mongod --version

# Check if service is running
net start | findstr MongoDB

# Or check with:
Get-Service -Name MongoDB
```

## Need Help?

1. **MongoDB Installation Guide**: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
2. **MongoDB Atlas Guide**: https://docs.atlas.mongodb.com/getting-started/
3. **Project README**: See `README.md` in project root
4. **Quick Start**: See `QUICKSTART.md` in project root

---

**Your frontend is ready! Just need to get MongoDB running to complete the setup.** 🚀
