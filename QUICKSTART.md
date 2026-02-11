# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### Step 1: Install MongoDB
Make sure MongoDB is installed and running on your system.

**Windows:**
- Download from https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Mac:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies (if not already done)
npm install

# Import sample data
npm run data:import

# Start the server
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### Step 3: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

The app will open at `http://localhost:5173`

### Step 4: Login and Explore

**Admin Access:**
1. Click "Login" in the header
2. Email: `admin@example.com`
3. Password: `admin123`
4. After login, click "Admin" in the header to access the dashboard

**User Access:**
1. Click "Login" in the header
2. Email: `john@example.com`
3. Password: `user123`

### Step 5: Test Features

**As a User:**
- Browse products on the home page
- Click on a product to view details
- Add products to cart
- View and manage cart
- Register a new account

**As an Admin:**
- Access admin dashboard
- Create new products
- Edit existing products
- Delete products
- View all products in a table

## 🎯 What to Try

1. **Shopping Flow:**
   - Add multiple products to cart
   - Change quantities
   - Remove items
   - Cart persists on page reload

2. **Admin Features:**
   - Create a product with custom details
   - Edit product information
   - Delete a product
   - View dashboard statistics

3. **Authentication:**
   - Register a new user
   - Login/Logout
   - Try accessing admin routes as a regular user (will redirect)

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongod` or check service status
- Check MONGO_URI in backend/.env

**Port Already in Use:**
- Backend: Change PORT in backend/.env
- Frontend: Vite will automatically suggest another port

**Module Not Found:**
- Run `npm install` in both backend and frontend directories

**Cannot Login:**
- Make sure you ran `npm run data:import` in the backend
- Check backend console for errors

## 📚 Next Steps

- Explore the codebase structure
- Modify the UI styles in `frontend/src/App.css`
- Add new features from the Future Enhancements list
- Deploy to production (Heroku, Vercel, etc.)

## 🎨 Customization Tips

**Change Colors:**
Edit CSS variables in `frontend/src/App.css`:
```css
:root {
  --primary: hsl(220, 90%, 56%);
  --secondary: hsl(280, 70%, 60%);
  /* ... */
}
```

**Add More Sample Products:**
Edit `backend/seeder.js` and run `npm run data:import` again

**Change Branding:**
- Update logo text in `frontend/src/components/Header.tsx`
- Modify hero section in `frontend/src/pages/HomePage.tsx`

Enjoy building! 🎉
