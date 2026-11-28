
# CIS 3339 Homework 1 - Student Management System

## Project Overview

This project is a full-stack Student Management System developed
for CIS 3339. The original HTML and JavaScript application was
migrated to Vue 3, and JSON-file storage was replaced with MongoDB.

The application allows users to manage students, courses, and
enrollments through a responsive web interface.

## Technologies Used

- Vue 3 Composition API
- Vue Router
- Pinia
- Vite
- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML and CSS

## Features

### Student Management

- Add students with a name, student ID, phone number, and ZIP code.
- Search for students by name.
- Display all students.
- Delete students.
- Validate required fields and prevent duplicate student IDs.

### Course Management

- Add courses with a course ID and course name.
- Display all courses.
- Delete courses.
- Validate required fields and prevent duplicate course IDs.

### Enrollment Management

- Select existing students and courses.
- Enroll students in courses.
- Prevent duplicate enrollments.
- Display students enrolled in a selected course.
- Automatically remove associated enrollments when a student
  or course is deleted.

## Prerequisites

- Node.js 24 or a compatible Node.js version
- npm
- MongoDB Community Edition
- A modern web browser

## Environment Configuration

The backend includes a .env file with the following configuration:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

The application uses a local MongoDB database. No cloud database,
authentication credentials, manual collection creation, or database
seeding is required.

## Installation and Setup

### 1. Start MongoDB

Make sure MongoDB Community Edition is installed locally.

On macOS with MongoDB 8.0 installed through Homebrew, run:

```bash
brew services start mongodb-community@8.0
```

On other operating systems, start the local MongoDB service using
the appropriate service manager.

### 2. Install Frontend Dependencies

From the main project directory, run:

```bash
cd frontend
npm install
```

### 3. Build the Frontend

While inside the frontend directory, run:

```bash
npm run build
```

This generates the production files in frontend/dist.

### 4. Install Backend Dependencies

```bash
cd ../backend
npm install
```

### 5. Start the Application

```bash
npm start
```

The backend automatically connects to MongoDB and initializes
the required collections and indexes.

### 6. Open the Application

Open the following URL in a web browser:

http://localhost:3000

Express serves both the compiled Vue frontend and the REST API.

## Development Mode

For frontend development, open a terminal and run:

```bash
cd frontend
npm run dev
```

In a separate terminal, starting from the main project directory:

```bash
cd backend
npm start
```

The development frontend is available at:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Check backend and database connection |
| GET | /api/students | Retrieve all students |
| GET | /api/students?name=John | Search for students |
| POST | /api/students | Add a student |
| DELETE | /api/students/:studentId | Delete a student |
| GET | /api/courses | Retrieve all courses |
| POST | /api/courses | Add a course |
| DELETE | /api/courses/:courseId | Delete a course |
| POST | /api/enrollments | Enroll a student |
| GET | /api/enrollments/:courseId | Retrieve a course roster |

## Database

The application uses three MongoDB collections:

- students
- courses
- enrollments

Unique indexes prevent duplicate students, courses, and enrollments.
The backend validates relationships before creating enrollments
and removes associated enrollments when a student or course
is deleted.

## Testing

The application was manually tested for:

- Student creation, searching, listing, and deletion.
- Course creation, listing, and deletion.
- Enrollment creation and course roster retrieval.
- Duplicate record prevention.
- Cascading enrollment deletion.
- Automatic initialization with an empty database.
- MongoDB persistence after restarting the server.
- Production build and Vue Router navigation.

## AI Usage

ChatGPT was used to assist with application development,
code generation, troubleshooting, testing procedures,
and project documentation. The application was implemented
and manually tested in Visual Studio Code.
