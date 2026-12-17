[[# InternTrack – Internship Application Management System

## About My Project

I developed **InternTrack** as an individual full-stack web development project using the MERN stack.

While applying for internships, managing company names, job roles, application dates, and interview updates can become difficult. So, I developed this application to help students maintain all their internship application details in one place.

Using InternTrack, users can register, log in, add internship applications, update their application status, and track their progress through a dashboard.

## Technologies I Used

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT and bcryptjs
- **API Integration:** Axios
- **Routing:** React Router
- **Icons:** Lucide React
- **Development Tool:** Visual Studio Code
- **Version Control:** Git and GitHub

## Features I Implemented

1. User registration and login.
2. Secure password hashing.
3. JWT-based authentication.
4. Protected dashboard.
5. Add new internship applications.
6. View all saved applications.
7. Edit application details.
8. Delete applications.
9. Update application status.
10. Search applications by company name or role.
11. Filter applications by status.
12. Dashboard statistics.
13. Form validation and error handling.

## Application Status

- Applied
- Assessment
- Interview
- Selected
- Rejected



## Project Folder Structure

```text
InternTrack/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   │   └── applications/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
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
├── .gitignore
└── README.md
```

## How to Run This Project

### Requirements

- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/AnushaReddy2208/InternTrack.git
cd InternTrack
```

### 2. Start the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run:

```bash
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## 📸 Application Screenshots

### 1. Login Page
![Login Page](screenshots/login.png)

### 2. Registration Page
![Registration Page](screenshots/register.png)

### 3. Dashboard
![Dashboard](screenshots/dashboard.png)

### 4. Applications List
![Applications List](screenshots/applications-list.png)
## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| POST | /api/applications | Add application |
| GET | /api/applications | View applications |
| PUT | /api/applications/:id | Edit application |
| DELETE | /api/applications/:id | Delete application |

## What I Learned

While developing this project, I got practical experience with:

- Building frontend components using React.
- Creating REST APIs using Node.js and Express.
- Connecting MongoDB Atlas with a backend application.
- Implementing user authentication using JWT.
- Performing CRUD operations.
- Connecting frontend and backend using Axios.
- Debugging errors and testing APIs.
- Using Git and GitHub to manage my project.

## Code0 – Development Assistance

I also used the Code0 extension in Visual Studio Code during my development process.

I used it as a coding assistant while working on the project, understanding code, and improving my implementation. I will document the specific activities I completed using Code0.

## Future Improvements

I would like to improve this project by adding:

- Email notifications.
- Internship deadline reminders.
- Resume upload.
- Calendar integration.
- Application progress analytics.
- Online deployment.

## Project Links

**GitHub Repository:**  
https://github.com/AnushaReddy2208/InternTrack
Live Application:
https://intern-track-61brnt33m-anusha-432f.vercel.app/


## My Experience

Building InternTrack helped me understand how a full-stack web application works in a practical way. I faced different errors during development, especially while connecting the frontend, backend, and database. Solving those errors helped me improve my debugging and development skills.

I developed this project individually to improve my practical knowledge and prepare for software development opportunities.

---

**Developed by me as an individual project.**
](https://github.com/AnushaReddy2208/InternTrack)](https://github.com/AnushaReddy2208/InternTrack)
