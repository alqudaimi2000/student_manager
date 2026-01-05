# Student Management System

A full-stack web application for managing student records, built with a Node.js/Express backend and a React frontend.

## Features

- View a list of all students in a table format
- Add new students with name, age, class, and email
- RESTful API for student data management
- Responsive UI built with Material-UI
- TypeScript for type safety on both frontend and backend
- MongoDB for data persistence

## Tech Stack

### Backend
- **Node.js** with **Express.js** for the server
- **TypeScript** for type safety
- **MongoDB** with **Mongoose** for database operations
- **CORS** for cross-origin requests

### Frontend
- **React** with **TypeScript**
- **Vite** for build tooling and development server
- **Material-UI (MUI)** for UI components
- **ESLint** for code linting

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **MongoDB** (running locally or a MongoDB Atlas account)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd project
   ```

2. Install backend dependencies:
   ```bash
   cd express2
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend/student-manager
   npm install
   ```

## Database Setup

1. Ensure MongoDB is running on your local machine (default connection: `mongodb://localhost:27017/database`)

2. If using MongoDB Atlas or a different connection string, update the connection URL in `express2/src/index.ts`:
   ```typescript
   mongoose.connect('your-mongodb-connection-string').then(() => {
     console.log('Connected to MongoDB');
   }).catch(err => {
     console.error('Failed to connect to MongoDB', err);
   });
   ```

## Running the Application

### Backend

1. Navigate to the backend directory:
   ```bash
   cd express2
   ```

2. For development (with hot reload):
   ```bash
   npm run dev
   ```

3. For production:
   ```bash
   npm run build
   npm start
   ```

The backend server will start on `http://localhost:3000`

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend/student-manager
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## API Documentation

The backend provides a RESTful API for student management:

### Endpoints

#### GET /students
Retrieves all students.

**Response:**
```json
[
  {
    "_id": "student-id",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 20,
    "class": "10th Grade"
  }
]
```

#### POST /students
Creates a new student.

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "age": 21,
  "class": "11th Grade"
}
```

**Response:** The created student object with `_id`.

#### PUT /students/:id
Updates an existing student.

**Request Body:** Same as POST, with fields to update.

**Response:** The updated student object.

#### DELETE /students/:id
Deletes a student by ID.

**Response:** The deleted student object.

### Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `404` - Not Found
- `500` - Internal Server Error

## Project Structure

```
project/
├── express2/                    # Backend
│   ├── src/
│   │   ├── index.ts            # Main server file
│   │   ├── models/
│   │   │   └── student.ts      # Student Mongoose model
│   │   └── routers/
│   │       └── students.ts     # Student API routes
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json
├── frontend/
│   └── student-manager/         # Frontend
│       ├── src/
│       │   ├── App.tsx         # Main React component
│       │   ├── main.tsx        # React entry point
│       │   ├── api/
│       │   │   └── students.ts # API client functions
│       │   ├── components/
│       │   │   ├── studentForm.tsx  # Form to add students
│       │   │   └── studentList.tsx  # Table to display students
│       │   └── types/
│       │       └── Student.ts   # TypeScript interfaces
│       ├── package.json
│       ├── vite.config.ts
│       ├── tsconfig.json
│       └── index.html
└── README.md                    # This file
```

## Development

### Building for Production

#### Backend
```bash
cd express2
npm run build
```

#### Frontend
```bash
cd frontend/student-manager
npm run build
```

### Linting

#### Frontend
```bash
cd frontend/student-manager
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.</content>
<parameter name="filePath">c:\Users\saeed\Desktop\project\README.md