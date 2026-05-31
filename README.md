# CareCaller 📞

A Full Stack Calling Management System built using React Native, Node.js, Express.js, and MongoDB.

## 🚀 Features

* User Registration & Login
* JWT Authentication
* Credit-Based Calling System
* Credit Deduction Management
* Call History Tracking
* MongoDB Database Integration
* RESTful APIs
* Responsive React Native Frontend
* Secure Protected Routes

---

## 🛠️ Tech Stack

### Frontend

* React Native
* Expo
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication

* JWT (JSON Web Tokens)

### Version Control

* Git
* GitHub

---

## 📂 Project Structure

### Backend

backend/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
└── server.js

### Frontend

mobile/
├── App.js
├── package.json
└── assets/

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/priyanshu0007-bit/carecaller-mobile.git
cd carecaller-mobile
```

### Install Dependencies

```bash
npm install
```

### Start Frontend

```bash
npm start
```

### Start Backend

```bash
cd backend
npm install
node server.js
```

---

## 🔑 Environment Variables

Create a `.env` file inside backend:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
```

---

## 📡 API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### User

```http
GET /api/user/profile
```

### Calls

```http
POST /api/call/deduct-credit
POST /api/call/save
GET /api/call/history
```

---

## 📸 Screens

* Login Screen
* Dashboard
* Credit Management
* Call History
* Logout

---

## 🎯 Future Enhancements

* Real-Time Voice Calling
* Credit Purchase System
* Admin Dashboard
* Push Notifications
* Cloud Deployment
* APK Release

---

## 👨‍💻 Author

**Priyanshu Ahir**

* GitHub: https://github.com/priyanshu0007-bit
* LinkedIn: https://linkedin.com/in/priyanshu-ahir-7aa890273

---

## ⭐ If you like this project

Give it a star on GitHub and feel free to contribute.
