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

This project was built using the following technologies:

Backend:
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- TypeScript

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
- Use a styled interface built with Tailwind CSS

This means the application fully supports **CRUD operations**:
- Create
- Read
- Update
- Delete

---

## Database

The application uses a PostgreSQL database called **taskmanager**.

Prisma ORM is used to:
- Define the database schema
- Generate the database client
- Run migrations
- Query the database from the backend

The main database model used in this project is the **Task** model, which contains:
- id
- title
- description
- status
- dueDate
- createdAt
- updatedAt

---

## API Endpoints

The backend API provides the following REST endpoints:

| Method | Endpoint | Description |
|-------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a new task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

These endpoints were tested using Postman before connecting the frontend.

---

## How to Run the Project

Follow these steps to run the application on your machine.

### 1. Install Dependencies

In the root project folder:

npm install 

Then go to the client folder:

cd client
npm install

---

### 2. Setup Database

Make sure PostgreSQL is installed and running.

Create a database called:
taskmanager


Make sure your `.env` file contains:

DATABASE_URL="postgresql://postgres:password@localhost:5432/taskmanager"

then run :
npx prisma migrate dev


This will create the database tables.

---

### 3. Run Backend Server

In the root folder:

npm run dev

The backend server will run on:
http://localhost:3000


You can test the API by visiting:
http://localhost:3000/api/tasks


---

### 4. Run Frontend React App

Open a new terminal and run:
cd client
npm run dev


The React frontend will run on:
http://localhost:5173



---

## How the Application Works

1. The user opens the React frontend.
2. The frontend requests tasks from the backend API.
3. The backend retrieves tasks from PostgreSQL using Prisma.
4. Tasks are displayed on the webpage.
5. The user can add, edit, or delete tasks.
6. The frontend sends requests to the API.
7. The API updates the database.
8. The frontend refreshes and displays updated data.

This shows a complete full-stack workflow from frontend → backend → database.

---

### Project Structure

The project is organised into two main parts: the backend API and the frontend React application.

TaskManager/
│
├── client/
│ ├── public/
│ ├── src/
│ │ ├── App.tsx
│ │ ├── main.tsx
│ │ ├── index.css
│ │ ├── App.css
│ │ └── assets/
│ ├── index.html
│ ├── vite.config.ts
│ ├── package.json
│ └── tsconfig files
│
├── prisma/
│
├── src/
│ ├── server.ts
│ ├── lib/
│ │ └── prisma.ts
│ └── generated/
│
├── .env
├── prisma.config.ts
├── package.json
├── tsconfig.json
└── README.md

### Explanation

The project is divided into two main parts: the backend and the frontend.

The backend is located in the `src` folder and handles API requests, database communication using Prisma ORM, and CRUD operations.

The frontend is located in the `client` folder and is built using React and TypeScript. It provides the user interface where users can create, update, and delete tasks.

The `prisma` folder contains the database schema and migrations, and the `.env` file stores the PostgreSQL database connection string.
---

## Conclusion

This project demonstrates the development of a full-stack web application using modern web technologies. It includes a RESTful API, database integration, and a frontend user interface. The application successfully performs CRUD operations and stores data permanently in a PostgreSQL database.

The project also demonstrates understanding of:
- REST API design
- Database modelling
- ORM usage (Prisma)
- React components and state management
- Full-stack application architecture

---

## Author

Student Name: TAHA NADEEM MEHAR
Module: Web Design and Programming  
Project: Task Manager Application