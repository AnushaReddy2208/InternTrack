# InternTrack – Internship Application Management System

## 📌 Project Description

InternTrack is a full-stack web application developed using the MERN stack. It helps students manage and track their internship applications in one place.

Users can register, log in securely, add internship applications, update application details, monitor application statuses, and organize their internship search efficiently.

## ✨ Features and Functionality

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Add internship applications.
- View all internship applications.
- Edit existing application details.
- Delete internship applications.
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Selected
  - Rejected
- Search and manage applications.
- Dashboard for application management.
- MongoDB database integration.
- User-specific application management.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios
- React Router

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JSON Web Token (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Code0
- Vercel

## 🏗️ Application Architecture

InternTrack follows a client-server architecture.

1. **Frontend:** React.js handles the user interface.
2. **Backend:** Node.js and Express.js handle API requests and application logic.
3. **Database:** MongoDB stores user accounts and internship application records.
4. **Authentication:** JWT handles user authentication and protected routes.
5. **API Communication:** Axios connects the frontend with backend REST APIs.

### Architecture Diagram

```text
             USER
               |
               v
        REACT FRONTEND
               |
               v
          AXIOS API
               |
               v
       NODE.JS + EXPRESS
               |
               v
           REST APIs
               |
               v
          MONGODB
           DATABASE
```

## 📁 Project Structure

```text
InternTrack/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   └── applications-list.png
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone Repository

```bash
git clone https://github.com/AnushaReddy2208/InternTrack.git
cd InternTrack
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the server folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the actual variable names required by your backend code. Never upload private credentials to GitHub.

### Step 4: Start Backend

```bash
npm run dev
```

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend API URL using the environment variable expected by your frontend code.

### Step 6: Start Frontend

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

http://localhost:5173

## 📸 Application Screenshots

### 1. Login Page

![Login Page](screenshots/login.png)

### 2. Registration Page

![Registration Page](screenshots/register.png)

### 3. Dashboard

![Dashboard](screenshots/dashboard.png)

### 4. Applications List

![Applications List](screenshots/applications-list.png)

## 🌐 Project Links

**GitHub Repository:**

https://github.com/AnushaReddy2208/InternTrack

**Live Application:**
https://intern-track-61brnt33m-anusha-432f.vercel.app

**Demonstration Video:**

Add your demonstration video link here, if available.

## 🤖 AI Development Experience – Code0

Code0 was used as an AI development assistant during the development of InternTrack.

It supported the development process through coding assistance, understanding technical concepts, debugging, and improving the application.

### Specific Tasks Where Code0 Was Used

1. **Project Architecture:** Used Code0 to understand MERN stack architecture and organize frontend and backend folders.

2. **Frontend Development:** Used Code0 for assistance with React components, application pages, and user interface functionality.

3. **Backend Development:** Used Code0 to understand Express.js API development, routes, controllers, and database connectivity.

4. **Authentication:** Used Code0 to understand JWT authentication, password hashing, and protected routes.

5. **Debugging:** Used Code0 to identify errors, understand error messages, and troubleshoot frontend, backend, and deployment issues.

AI-generated suggestions were reviewed, modified where necessary, and tested during development.

## 🧪 Testing

| Test Case | Expected Result |
|---|---|
| User Registration | New account created |
| User Login | Dashboard opens |
| Invalid Login | Error message displayed |
| Add Application | Application saved |
| View Applications | Records displayed |
| Edit Application | Updated details displayed |
| Delete Application | Application removed |
| Protected Route | Unauthorized access denied |

## 🎯 Conclusion

InternTrack provides a simple and organized platform for students to manage their internship applications efficiently.

This project demonstrates practical knowledge of full-stack web development, React.js, Node.js, Express.js, MongoDB, REST APIs, authentication, database management, deployment, and AI-assisted software development.

It also provides practical experience in problem-solving, debugging, and the software development lifecycle.

---

**Developed as a Full-Stack MERN Project.**
