# Ecommerce MERN Application

A full-stack ecommerce application built with the MERN stack (MongoDB, Express, React, Node.js) following SOLID principles and clean architecture patterns.

## 🚀 Features

### User Features
- ✅ User authentication (Register/Login) with JWT
- ✅ Browse products with beautiful UI
- ✅ View product details
- ✅ Shopping cart functionality
- ✅ Add/Remove items from cart
- ✅ Persistent cart (localStorage)

### Admin Features
- ✅ Admin dashboard with statistics
- ✅ Product management (Create, Read, Update, Delete)
- ✅ Protected admin routes
- ✅ Role-based access control

## 🏗️ Architecture

### Backend Structure
```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── models/          # Mongoose schemas
│   ├── services/        # Business logic layer
│   ├── repositories/    # Data access layer
│   ├── middlewares/     # Custom middleware (Auth, Error handling)
│   ├── routes/          # API route definitions
│   ├── utils/           # Helper functions
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env                 # Environment variables
└── seeder.js            # Database seeder
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components
│   ├── context/         # Global state (Auth, Cart)
│   ├── services/        # API service calls
│   ├── hooks/           # Custom React hooks
│   ├── types.ts         # TypeScript type definitions
│   ├── App.tsx          # Main app component
│   └── App.css          # Global styles
```

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **Morgan** - HTTP logging
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **Context API** - State management

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local installation or MongoDB Atlas)
- npm or yarn

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd "Ecommerce Web MERN"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here_change_in_production
```

Seed the database with sample data:
```bash
npm run data:import
```

Start the backend server:
```bash
npm run dev
```

The API will be running at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The application will be running at `http://localhost:5173`

## 👤 Test Credentials

After running the seeder, you can use these credentials:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User:**
- Email: `john@example.com`
- Password: `user123`

## 📡 API Endpoints

### Authentication
- `POST /api/users` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

## 🎨 Design Features

- Modern gradient-based UI
- Smooth animations and transitions
- Responsive design for all devices
- Card-based layouts
- Sticky navigation
- Interactive hover effects
- Professional color scheme
- Clean typography (Inter font)

## 🏛️ Design Patterns Used

1. **Repository Pattern** - Separates data access logic
2. **Service Layer Pattern** - Encapsulates business logic
3. **MVC Pattern** - Separates concerns
4. **Context Pattern** - Global state management
5. **Protected Route Pattern** - Route guards

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes (frontend & backend)
- Role-based access control
- Helmet.js for security headers
- CORS configuration
- Input validation

## 📦 Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm run data:import    # Import sample data
npm run data:destroy   # Destroy all data
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🚧 Future Enhancements

- [ ] Order management system
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product reviews and ratings
- [ ] Search and filter functionality
- [ ] User profile management
- [ ] Order history
- [ ] Email notifications
- [ ] Image upload functionality
- [ ] Advanced admin analytics
- [ ] Wishlist feature

## 📝 License

ISC

## 👨‍💻 Author

Your Name

---

**Note:** This is a demonstration project showcasing MERN stack development with clean architecture principles.
