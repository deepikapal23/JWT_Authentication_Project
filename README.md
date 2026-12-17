# JWT Authentication Project

A beginner-friendly full-stack authentication application using **Express.js, JSON Web Tokens (JWT), and React (Vite)**.

## Features
- User registration with username and password
- Password hashing with bcryptjs
- Login validates credentials and returns a JWT
- React stores the JWT in `localStorage`
- Protected Express API route checks the JWT
- React displays protected content only after successful authentication
- Logout removes the saved token

> Note: This assignment uses an in-memory array for users, as specified in the task. Registered users disappear when the backend restarts. This is suitable for a classroom demonstration, not production use.

## Requirements
- Node.js (LTS recommended)
- npm

## 1. Start the backend

Open a terminal in the `server` folder:

```bash
npm install
```

Create a `.env` file by copying `.env.example`, then set a private JWT secret.

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Start the React frontend

Open a second terminal in the `client` folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## 3. Try the application
1. Choose **Register** and create a username and password.
2. Log in using the same credentials.
3. The app saves the JWT in browser local storage.
4. Open the protected dashboard. The frontend sends the token in the `Authorization: Bearer <token>` header.
5. Select **Logout** to remove the token.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Validate credentials and return a JWT |
| GET | `/api/protected` | Return protected data; requires a valid JWT |

### Example request body

```json
{
  "username": "student",
  "password": "mypassword123"
}
```

### Protected request header

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Project structure

```text
JWT_Authentication_Project/
├── README.md
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── client/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Security note
This is an educational starter project. For a real application, use a persistent database, HTTPS, rate limiting, secure cookie-based token storage where appropriate, input validation, and a strong secret stored outside source control. Never commit your real `.env` file.
