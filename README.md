# COMP3123 Assignment 02 — Employee Management System

**Student:** Daniel Alvarez  
**Student ID:** 101589165  
**Course:** COMP3123 — Full Stack Development I

## Project Overview

This project is a full-stack Employee Management System developed using the MERN stack (MongoDB, Express.js, React, and Node.js).

It extends the REST API developed in Assignment 1 by introducing a React frontend, employee search functionality, profile picture uploads, protected routes, persistent authentication, and cloud deployment.

Users can register, log in, and securely create, view, update, search, and delete their own employee records through a responsive web application.

## Live Deployment

| Service | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://frontend-five-liard-77.vercel.app/ |
| Backend | Render | https://one01589165-comp3123-assignment2-reactjs.onrender.com |
| Health Check | Render | https://one01589165-comp3123-assignment2-reactjs.onrender.com/health |
| Database | MongoDB Atlas | Cloud-hosted MongoDB |
| Source Code | GitHub | https://github.com/Dann1706/101589165_comp3123_assignment2_reactjs |

The backend is hosted on Render's free tier. The initial request may take longer if the service has been inactive.

## Features

### Backend

- User registration with bcrypt password hashing
- User login with JSON Web Token (JWT) authentication
- Protected employee management endpoints
- Employee CRUD operations
- User-based employee ownership and access control
- Employee search by department and position
- Case-insensitive and partial-match search
- Profile picture uploads using multipart/form-data
- Profile picture type and size validation
- Unique filenames for uploaded images
- Removal of replaced and deleted employee images
- Input validation using express-validator
- Security headers using Helmet
- Cross-Origin Resource Sharing (CORS)
- API rate limiting
- Centralized JSON error handling
- HTTP request logging using Morgan and Winston
- MongoDB Atlas database integration
- Health check endpoint

### Frontend

- Responsive React application
- Material UI components and custom dark theme
- User registration and login forms
- Protected routes using React Router
- Persistent authentication using localStorage
- Employee dashboard with summary statistics
- Employee list with profile picture thumbnails
- Employee details page
- Add and edit employee forms
- Employee deletion confirmation dialog
- Search by department and position
- Profile picture preview and validation
- Loading, empty, and error states
- User-friendly validation messages
- Automatic handling of unauthorized sessions
- User-friendly rate-limiting error messages
- Logout functionality
- Custom 404 page

## Technologies Used

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- jsonwebtoken
- express-validator
- Helmet
- express-rate-limit
- Morgan
- Winston
- dotenv
- CORS
- Multer
- file-type

### Frontend

- React
- Vite
- React Router
- Axios
- Material UI
- Material UI Icons
- Emotion
- JavaScript
- HTML and CSS

### Development and Deployment

- Git
- GitHub
- Postman
- Render
- Vercel
- Visual Studio Code

## Application Architecture

The application uses a client-server architecture that separates frontend presentation, backend business logic, and database persistence.

```text
User / Web Browser
        |
        v
React Frontend (Vercel)
        |
        | HTTPS / Axios / JSON / FormData
        | Authorization: Bearer JWT
        v
Express REST API (Render)
        |
        | Mongoose
        v
MongoDB Atlas
```

The React frontend communicates with the Express REST API through Axios. The backend validates incoming requests, authenticates users, enforces employee ownership, and performs database operations through Mongoose.

Profile pictures are uploaded to the backend file system, while MongoDB stores their associated paths.

## Project Structure

```text
101589165_comp3123_assignment2_reactjs/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── vercel.json
├── postman/
└── README.md
```

### Backend Structure

- `server.js` — Express application setup, middleware registration, routes, and server startup.
- `routes/` — API endpoints for user authentication and employee management.
- `models/` — Mongoose schemas for users and employees.
- `controllers/` — Request handling and business logic.
- `middleware/` — Authentication, ownership verification, image uploads, validation, and error handling.
- `config/` — MongoDB connection and Winston logger configuration.
- `uploads/` — Storage location for uploaded employee profile pictures.
- `.env.example` — Template for backend environment variables.

### Frontend Structure

- `components/` — Reusable interface components, including the navigation bar and employee form.
- `pages/` — Authentication, employee management, and error pages.
- `App.jsx` — Application routing and main component configuration.
- `vercel.json` — Single-page application routing configuration for Vercel.
- `.env.example` — Template for frontend environment variables.

## Installation and Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Dann1706/101589165_comp3123_assignment2_reactjs.git
cd 101589165_comp3123_assignment2_reactjs
```

### 2. Configure the Backend

Navigate to the backend directory and install dependencies.

```bash
cd backend
npm ci
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CORS_ORIGIN=http://localhost:5173
```

Replace the placeholders with valid configuration values.

Start the backend:

```bash
npm start
```

The backend runs at:

```text
http://localhost:8080
```

### 3. Verify the Backend

Send the following request using Postman or a web browser:

```http
GET http://localhost:8080/health
```

A successful HTTP 200 response confirms that the server is running.

### 4. Configure the Frontend

Open a separate terminal and navigate to the frontend directory.

```bash
cd frontend
npm ci
```

Create a `.env` file using `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:8080/api/v1
```

Start the React development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

### 5. Production Build

To generate a production build of the frontend:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

**Security:** Never commit private `.env` files, database credentials, or JWT secrets.

## API Endpoints

### User Authentication

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| POST | `/api/v1/user/signup` | Register a new user | 201 |
| POST | `/api/v1/user/login` | Authenticate and receive a JWT | 200 |

### Employee Management

All employee endpoints require a valid JWT.

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/api/v1/emp/employees` | Retrieve the authenticated user's employees | 200 |
| POST | `/api/v1/emp/employees` | Create an employee | 201 |
| GET | `/api/v1/emp/employees/:eid` | Retrieve an employee by ID | 200 |
| PUT | `/api/v1/emp/employees/:eid` | Update an employee | 200 |
| DELETE | `/api/v1/emp/employees?eid=ID` | Delete an employee | 204 |
| GET | `/api/v1/emp/employees/search` | Search employees by department or position | 200 |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Verify server availability |

### Authentication Header

Protected requests must include:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Users can access and manage only their own employee records.

## Employee Search

The application supports searching employees by department, position, or both.

Example requests:

```http
GET /api/v1/emp/employees/search?department=Engineering
```

```http
GET /api/v1/emp/employees/search?position=Developer
```

```http
GET /api/v1/emp/employees/search?department=Engineering&position=Developer
```

Search functionality supports:

- Case-insensitive matching
- Partial matching
- Combined department and position filters
- Empty results when no employees match
- Search input validation
- Escaping of regular expression characters
- Filtering based on the authenticated user's ownership

The React frontend provides search inputs and a clear-search option.

## Employee Profile Pictures

Employees can optionally have a profile picture when they are created or updated.

Profile pictures are submitted using `multipart/form-data` with the employee information.

Supported image formats:

- JPEG
- PNG
- WebP

Maximum file size: **2 MB (2,097,152 bytes).**

The backend validates the uploaded file's MIME type, size, and detected file type. Unique filenames are generated to reduce filename collisions.

When an employee's picture is replaced, the previous uploaded file is removed. Associated uploaded files are also removed when an employee is deleted.

MongoDB stores the image path in the `profile_picture` field rather than storing the raw image binary.

The frontend provides image previews, client-side validation, profile picture thumbnails, and a placeholder for employees without a profile picture.

## React Application Routes

| Route | Description | Access |
|---|---|---|
| `/` | Application entry point | Public |
| `/login` | User login | Public |
| `/signup` | User registration | Public |
| `/employees` | Employee dashboard and list | Protected |
| `/employees/add` | Add an employee | Protected |
| `/employees/:id` | View employee details | Protected |
| `/employees/:id/edit` | Edit an employee | Protected |
| `*` | Custom 404 page | Public |

Protected routes redirect unauthenticated users to the login page.

Vercel is configured to serve `index.html` for client-side routes, allowing React Router to handle direct navigation and browser refreshes.

## React Components and State Management

The frontend uses reusable React components and controlled forms.

Important components and pages include:

- `Navbar` — Navigation, authenticated user information, and logout.
- `EmployeeForm` — Reusable employee creation and editing form.
- `EmployeeList` — Employee dashboard, search, table, and deletion controls.
- `AddEmployee` — Employee creation page.
- `EditEmployee` — Employee update page with prefilled information.
- `EmployeeDetails` — Detailed employee information.
- `NotFound` — Custom 404 page.

React hooks manage component state, form values, loading indicators, validation errors, and API responses.

An authentication context manages shared authentication state across the application.

## Axios API Integration

The frontend uses a shared Axios configuration with the API base URL defined through `VITE_API_URL`.

An Axios request interceptor attaches the JWT to protected API requests.

An Axios response interceptor handles unauthorized responses by clearing invalid authentication information and redirecting the user to the login page when appropriate.

Authentication errors during login are displayed to the user without unnecessarily redirecting the page.

## Authentication and Authorization

Users register through the signup endpoint. Passwords are hashed using bcrypt before being stored in MongoDB.

During login, the backend verifies the submitted credentials and generates a JSON Web Token.

The frontend stores authentication information in localStorage to maintain the session when the browser is refreshed.

The authentication middleware verifies the token and identifies the authenticated user.

Each employee contains a `user` ObjectId referencing its owner. Employee queries are restricted to the authenticated user's ID, preventing users from viewing, updating, searching, or deleting records belonging to another user.

Ownership is also checked before processing employee update uploads.

Logging out removes stored authentication information and prevents further access to protected routes.

### Authentication Storage Trade-off

localStorage provides a straightforward method of maintaining authentication across page refreshes. However, tokens stored in localStorage may be exposed if a cross-site scripting vulnerability exists.

For a production application with stricter security requirements, secure HttpOnly cookies and additional session protection could be considered.

## Security Features

### Password Hashing

User passwords are hashed using bcryptjs before storage. Plain-text passwords are not stored in the database.

### Helmet

Helmet adds HTTP security headers to help protect the application against common web security risks.

Uploaded profile pictures are configured to allow access from the separately hosted frontend.

### Cross-Origin Resource Sharing

CORS restricts browser-based API access to the configured frontend origin.

Local development:

```env
CORS_ORIGIN=http://localhost:5173
```

Cloud deployment:

```env
CORS_ORIGIN=https://frontend-five-liard-77.vercel.app
```

### Rate Limiting

The application allows up to **100 requests per 15 minutes** for routes under `/api/v1`, including authentication and employee management endpoints.

When the limit is exceeded, the API returns HTTP `429 Too Many Requests`.

The frontend provides a user-friendly message when a rate-limit response is received.

### Input Validation

The application uses express-validator to validate user registration and employee information, including required fields, email formats, password lengths, salary values, and dates.

The frontend also validates form inputs before submission.

Invalid requests return HTTP `400 Bad Request` with appropriate error information.

### File Upload Security

Profile picture uploads are restricted by file type and size.

The backend checks detected file signatures in addition to the declared MIME type. Invalid uploads are rejected, and temporary uploaded files are cleaned up when appropriate.

### Error Handling

Centralized Express error-handling middleware returns JSON error responses without intentionally exposing internal server details.

The frontend displays user-friendly messages for failed requests, invalid credentials, validation errors, and unavailable resources.

### Environment Security

Sensitive configuration values are stored in private environment variables.

Private `.env` files are excluded from Git. The repository includes `.env.example` files containing safe configuration placeholders.

## MongoDB Configuration

The application uses MongoDB Atlas for persistent database storage.

The main collections are:

### Users Collection

Stores registered user information, including:

- Username
- Email
- Hashed password

### Employees Collection

Stores employee information, including:

- First name
- Last name
- Email
- Position
- Salary
- Date of joining
- Department
- Profile picture path
- User ownership reference

Employee ownership is maintained through an ObjectId referencing the corresponding user.

The intended database name is `comp3123_assignment2`. However, the submitted cloud deployment currently uses MongoDB Atlas's default `test` database due to the existing connection configuration.

The existing database was retained to preserve tested employee records and avoid disrupting the working cloud deployment.

For a new installation, the MongoDB connection string can explicitly specify `comp3123_assignment2`.

## Application Logging

Morgan records HTTP request information and passes it to Winston.

Winston writes application logs to `logs/app.log` and displays log messages in the terminal.

Request logs include information such as timestamps, request methods, paths, response status codes, and user-agent details.

Passwords, JWT secrets, and database credentials are not intentionally included in the logging configuration.

Generated log files are excluded from Git.

Logging functionality and server availability are demonstrated through the supporting assignment evidence.

## HTTP Response Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource successfully created |
| 204 | Employee successfully deleted without a response body |
| 400 | Invalid request data or upload |
| 401 | Missing, invalid, or expired authentication |
| 404 | Resource not found or not accessible |
| 409 | Duplicate user registration |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

## Cloud Deployment

### Backend — Render

The Express backend is deployed as a Render Web Service.

Deployment configuration:

| Setting | Value |
|---|---|
| Branch | `main` |
| Root Directory | `backend` |
| Runtime | Node.js |
| Build Command | `npm ci` |
| Start Command | `npm start` |

The following environment variables are configured privately in Render:

- `MONGODB_URI`
- `JWT_SECRET`
- `CORS_ORIGIN`
- `NODE_ENV`
- `PORT`

MongoDB Atlas network access is configured to allow the Render service to connect to the database.

### Frontend — Vercel

The React frontend is deployed using Vercel.

Deployment configuration:

| Setting | Value |
|---|---|
| Branch | `main` |
| Root Directory | `frontend` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

The frontend environment variable is configured as:

```env
VITE_API_URL=https://one01589165-comp3123-assignment2-reactjs.onrender.com/api/v1
```

The `vercel.json` configuration enables React Router to handle direct navigation and browser refreshes.

Both deployment services are connected to the GitHub repository.

## Testing

The application was tested throughout development using Postman, local browser testing, MongoDB Atlas, and the deployed cloud application.

### Postman Testing

The `postman/` directory contains seven exported Postman collections:

- Authentication
- Employee CRUD
- Employee Search
- Health Check
- Profile Picture Upload
- Security and Ownership
- Validation and Error Handling

Testing covered authentication, employee management, search functionality, image uploads, validation, and ownership restrictions.

To use the collections:

1. Open Postman.
2. Import the JSON collection files from the `postman/` directory.
3. Ensure the backend is running or update request URLs to the deployed backend.
4. Authenticate using a test account.
5. Use the returned JWT when executing protected requests.
6. Update employee IDs and local upload file paths as necessary.

### Frontend Testing

Frontend testing included:

- User registration and login
- Protected route navigation
- Authentication persistence after browser refresh
- Employee dashboard and list
- Employee creation
- Employee details
- Employee updates
- Employee deletion
- Employee search
- Profile picture uploads and previews
- Invalid image upload handling
- Form validation
- Logout and protected route redirection

### Cloud Deployment Testing

The deployed application was tested for:

- Successful backend deployment
- Successful frontend deployment
- Backend health check
- MongoDB Atlas connectivity
- Frontend and backend CORS integration
- User login
- Employee data retrieval
- Session persistence after browser refresh
- Employee search
- Employee details
- Employee creation with a profile picture
- Employee updates
- Employee deletion
- Logout and protected route redirection

Screenshots are provided as supporting assignment evidence.

## Sample Test Accounts

The following accounts were created specifically for application testing.

| Username | Email | Password |
|---|---|---|
| `user_a` | `usera@example.com` | `TestUserA2026!` |
| `user_b` | `userb@example.com` | `TestUserB2026!` |

These accounts allow authentication and employee ownership functionality to be demonstrated.

They are demonstration accounts and do not contain real personal information.

## Known Limitations

- Render's free-tier backend may become inactive after a period without requests, resulting in a slower initial response.
- Uploaded profile pictures are stored on Render's ephemeral file system. Images may be lost when the service restarts or redeploys, although employee records remain stored in MongoDB Atlas.
- Persistent image storage using a cloud storage service could improve deployment reliability.
- The current deployed database is named `test` rather than `comp3123_assignment2`. This does not prevent application functionality but differs from the specified database naming requirement.
- Authentication tokens are stored in localStorage, which has security trade-offs compared with secure HttpOnly cookies.
- Uploaded profile pictures are served through static URLs. Employee API records are protected by ownership checks, but image URLs are not independently authenticated.
- The frontend production build generates a bundle-size warning. Future optimization could include lazy loading and code splitting.

## AI Usage Acknowledgment

OpenAI ChatGPT was used as a development assistance tool throughout this assignment for implementation guidance, debugging, testing strategies, deployment troubleshooting, and documentation preparation.

The application was implemented, configured, tested, and reviewed by the student.

AI usage is also disclosed through the assignment's required AI Usage Declaration.

## Author

**Daniel Alvarez**  
Student ID: 101589165  
George Brown College  
COMP3123 — Full Stack Development I

GitHub: https://github.com/Dann1706