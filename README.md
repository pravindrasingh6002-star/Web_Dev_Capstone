# 🛍️ ShopSphere – MERN Stack E-Commerce Platform

ShopSphere is a full-stack e-commerce web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides users with an online shopping experience where they can explore products, search and filter items, manage their shopping cart, create accounts, and place orders.

## 🌐 Live Demo

- **Frontend: https://shopsphere-one-gamma.vercel.app/
- **Backend API:** https://shopsphere-backend-la6e.onrender.com
- **GitHub Repository:** https://github.com/pravindrasingh6002-star/Web_Dev_Capstone

## 📌 Project Overview

The main objective of ShopSphere is to develop a user-friendly and responsive e-commerce platform with a functional frontend and backend.

The application connects a React frontend with an Express and Node.js backend, while MongoDB Atlas stores application data.

## ✨ Features

### 👤 User Authentication
- User registration and login
- Secure password hashing
- JWT-based authentication
- User logout

### 🛒 Shopping Cart
- Add products to cart
- Increase or decrease product quantity
- Remove products from cart
- Clear shopping cart
- Automatic subtotal calculation
- Free shipping calculation

### 📦 Product Management
- Display products dynamically from MongoDB
- Product search functionality
- Category-based filtering
- Product availability filtering
- Sort products by price and newest arrivals
- Product pagination

### 🧾 Order Management
- Place orders through checkout
- View previous orders
- Login required for checkout

### 📱 User Interface
- Responsive design
- Navigation bar
- Product cards
- Category sections
- Search functionality
- Mobile-friendly layout

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| CSS3 | Styling |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 📂 Project Structure

```text
ShopSphere/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── MyOrders.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/pravindrasingh6002-star/Web_Dev_Capstone.git
```

### 2. Open the Project

```bash
cd Web_Dev_Capstone
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Fetch products |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/myorders` | Retrieve user orders |

## ☁️ Deployment

ShopSphere is deployed using the following services:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend connects to the deployed backend through the `VITE_API_URL` environment variable.

For production deployment, configure:

```env
VITE_API_URL=https://shopsphere-backend-la6e.onrender.com
```

Configure backend database and authentication variables securely in Render.

## 🔐 Security Notes

- Never upload `.env` files containing credentials to GitHub.
- Never expose MongoDB connection strings or JWT secrets.
- Use environment variables for sensitive configuration.
- Keep authentication and authorization checks on the backend.

## 🎯 Future Enhancements

- Online payment gateway integration
- Wishlist functionality
- Product reviews and ratings
- Admin dashboard
- Order tracking
- Email notifications
- Improved product recommendations

## 👨‍💻 Developer

**Pravindra Singh**

B.Tech – Computer Science and Engineering (AI/ML)

K.R. Mangalam University, Gurugram

## 📜 License

This project is developed for educational and academic purposes.

---

⭐ If you find this project interesting, consider giving the repository a star!
