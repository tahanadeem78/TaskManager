# Task Manager Web Application

## Project Overview

This project is a full-stack Task Manager web application developed as part of a Web Development module assignment. The purpose of this application is to allow users to create, view, update, and delete tasks through a web interface connected to a backend API and a PostgreSQL database.

The project demonstrates the use of a RESTful API, database integration using Prisma ORM, and a React frontend built with TypeScript and Tailwind CSS.

This application follows a typical full-stack architecture:
- Backend API built with Node.js and Express
- Database managed using Prisma ORM and PostgreSQL
- Frontend built using React, TypeScript, and Tailwind CSS
- Communication between frontend and backend through REST API endpoints

---

## Technologies Used

Backend:
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- TypeScript
- JWT (authentication)
- bcrypt (password hashing)

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS

Tools:
- Postman (API testing)
- Git (version control)
- WebStorm (IDE)

---

## Features of the Application

The Task Manager application allows users to:

- Create a new task
- View all tasks
- Update an existing task
- Delete a task
- Store tasks in a PostgreSQL database
- View tasks through a React frontend interface
- Search and filter tasks
- Set task status (todo / completed)
- Use a styled interface built with Tailwind CSS
- Access protected routes using JWT authentication

This means the application fully supports **CRUD operations**:
- Create
- Read
- Update
- Delete

---

## Authentication (Important)

This application uses **JSON Web Token (JWT) authentication**.

- Users log in using an email and password
- Passwords are securely hashed using bcrypt
- A JWT token is generated after successful login
- This token is required to access protected routes (create, update, delete)

### Token Handling

For simplicity, the frontend does not include a full login UI. Instead:

1. A token is generated using Postman via the login endpoint
2. The token is stored in the browser using localStorage:
   localStorage.setItem("token", "your_token_here")
3. The frontend reads this token dynamically and includes it in API requests

This approach avoids hardcoding the token in the source code and makes the authentication process more realistic.

Note: The token expires after 24 hours and must be refreshed.

---

## Database

The application uses a PostgreSQL database called **taskmanager**.

Prisma ORM is used to:
- Define the database schema
- Generate the database client
- Run migrations
- Query the database from the backend

The main database models include:

User:
- id
- email
- password
- name
- createdAt

Task:
- id
- title
- description
- status
- dueDate
- createdAt
- updatedAt
- userId (linked to User)

This demonstrates a one-to-many relationship where one user can have multiple tasks.

---

## API Endpoints

| Method | Endpoint | Description |
|-------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login and receive JWT |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a new task (protected) |
| PATCH | /api/tasks/:id | Update a task (protected) |
| DELETE | /api/tasks/:id | Delete a task (protected) |

These endpoints were tested using Postman before connecting the frontend.

---

## How to Run the Project

### 1. Install Dependencies

In the root folder:
npm install

Then install frontend dependencies:
cd client
npm install

---

### 2. Setup Database

Make sure PostgreSQL is installed and running.

Create a database called:
taskmanager

Create a `.env` file in the root folder:
DATABASE_URL="postgresql://postgres:password@localhost:5432/taskmanager"
PORT=3000

Run migrations:
npx prisma migrate dev

---

### 3. Run Backend Server

npm run dev

Backend runs on:
http://localhost:3000

---

### 4. Run Frontend

Open a new terminal:
cd client
npm run dev

Frontend runs on:
http://localhost:5173

---

### 5. Setup Authentication Token

After logging in via Postman, copy the token and store it in browser:

localStorage.setItem("token", "your_token_here")

This allows the frontend to access protected routes.

---

## How the Application Works

1. The user opens the React frontend
2. The frontend requests tasks from the backend API
3. The backend retrieves tasks from PostgreSQL using Prisma
4. Tasks are displayed on the webpage
5. The user can add, edit, or delete tasks
6. Protected actions require a valid JWT token
7. The API updates the database
8. The frontend refreshes and displays updated data

---

## Project Structure

TaskManager/
│
├── client/
│ ├── src/
│ │ ├── components/
│ │ ├── App.tsx
│ │ └── services/
│
├── prisma/
│ ├── schema.prisma
│ └── migrations/
│
├── src/
│ ├── routes/
│ ├── controllers/
│ ├── middleware/
│ ├── server.ts
│ └── lib/
│
├── package.json
├── tsconfig.json
└── README.md

---

## Conclusion

This project demonstrates the development of a full-stack web application using modern technologies. It includes a RESTful API, database integration, and a React frontend.

The project demonstrates understanding of:
- REST API design
- Database relationships
- Prisma ORM
- React component structure
- Authentication and security (JWT, bcrypt)
- Separation of concerns

---

## Author

Student Name: TAHA NADEEM MEHAR  
Module: Web Design and Programming  
Project: Task Manager Application