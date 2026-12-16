# InternTrack – Internship Application Management System

A full-stack web application built using the MERN stack to help students manage and track their internship applications in one place.

## About the Project

InternTrack allows students to maintain internship application records, monitor application progress, and organize their job search efficiently.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Add, view, edit, and delete internship applications
- Update application status
- Search applications by company name or job role
- Filter applications by status
- Dashboard statistics
- Form validation and error handling
- User-specific application records
- Logout confirmation

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT, bcryptjs |
| API Requests | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
InternTrack/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd InternTrack
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Internship Applications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Add an application |
| GET | `/api/applications` | Get user applications |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Application endpoints require a valid JWT Bearer token.

## Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects application routes.
- Application records are associated with individual users.
- Environment variables are excluded from Git tracking.
- Never commit actual database credentials or JWT secrets.

## Future Enhancements

- Email notifications for interview updates
- Application deadline reminders
- Resume management
- Analytics and application progress charts
- Cloud deployment

## Development Tools and Contributions

### Code0 Activities

Record 3–5 genuine development activities performed using the Code0 VS Code extension.

1. [Add actual activity and outcome]
2. [Add actual activity and outcome]
3. [Add actual activity and outcome]

Do not list activities that were not performed.

## Project Status

Core authentication, internship application CRUD operations, search, filtering, validation, and dashboard functionality have been implemented and tested locally.

Deployment and further improvements are planned.

## Author

Developed as an individual full-stack project for internship and placement preparation.
