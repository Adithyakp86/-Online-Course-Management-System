# Online Course Management System - MERN Stack

A complete CRUD application built with MongoDB, Express.js, React, and Node.js.

## Features

- **Course Management**: Create, read, update, and delete courses
- **Student Management**: Create, read, update, and delete students
- **Course Enrollment**: Students can be enrolled in courses
- **Responsive Design**: Built with Bootstrap for a clean, modern UI

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn package manager

## Project Structure

```
course-management-system/
├── backend/
│   ├── models/
│   │   ├── Course.js
│   │   └── Student.js
│   ├── routes/
│   │   ├── courseRoutes.js
│   │   └── studentRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Courses.jsx
    │   │   └── Students.jsx
    │   ├── api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## Installation & Setup

### 1. MongoDB Setup

Make sure MongoDB is installed and running on your system:

```bash
# Start MongoDB (if using local installation)
mongod
```

Or update the `MONGODB_URI` in `backend/.env` with your MongoDB connection string.

### 2. Backend Setup

```bash
cd backend
npm install
```

Edit the `.env` file if needed:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/course-management
```

Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## API Endpoints

### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Students

- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Use the navigation menu to switch between Courses and Students pages
3. Add, edit, or delete courses and students using the forms and buttons provided
4. When adding/editing a student, select a course from the dropdown to enroll them

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Bootstrap** - CSS framework

## Database Schema

### Course
```javascript
{
  courseName: String (required),
  courseCode: String (required, unique),
  instructor: String (required),
  timestamps: true
}
```

### Student
```javascript
{
  name: String (required),
  email: String (required, unique),
  enrolledCourse: ObjectId (reference to Course, optional),
  timestamps: true
}
```

## License

MIT
