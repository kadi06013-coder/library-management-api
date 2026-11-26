# 📚 Library Management API

A RESTful Backend API for managing a library system, developed with **Node.js, Express.js, MongoDB and Mongoose**.

This project provides user authentication, JWT-protected endpoints and complete CRUD operations for book management.

## 🚀 Features

### Authentication & Security
- User registration and login
- Password hashing using bcrypt
- JSON Web Token (JWT) authentication
- Protected API routes
- Role field for user accounts

### Book Management
- Create a new book
- Retrieve all books
- Retrieve a book by ID
- Update book information
- Delete a book
- Prevent duplicate ISBN entries
- Automatically associate books with their creators

### Validation & Error Handling
- Required field validation
- Unique ISBN constraint
- Appropriate HTTP status codes
- Error handling for invalid IDs and missing resources

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |
| JSON Web Token | Authentication |
| dotenv | Environment configuration |
| Postman | API testing |
| Nodemon | Development server |

## 📁 Project Structure

```text
library-management-api/
│
├── Controllers/
│   ├── authController.js
│   └── bookController.js
│
├── Models/
│   ├── User.js
│   └── Book.js
│
├── Routes/
│   ├── authRoutes.js
│   └── bookroutes.js
│
├── Middleware/
│   └── authMiddleware.js
│
├── db/
│   └── connect.js
│
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd library-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and configure:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

**Important:** Never share your `.env` file or publish your database credentials and JWT secret.

### 5. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## 🔗 API Endpoints

All book endpoints require JWT authentication using the Bearer Token scheme.

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Book Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Create a new book |
| GET | `/api/books` | Retrieve all books |
| GET | `/api/books/:id` | Retrieve a book by ID |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) to protect book management routes.

To access protected endpoints:

1. Register an account.
2. Log in to receive an access token.
3. Copy the token.
4. Select `Bearer Token` in Postman Authorization.
5. Include the token in protected requests.

## 📖 Book Data Model

A book contains the following fields:

| Field | Type | Description |
|---|---|---|
| title | String | Book title |
| author | String | Author name |
| genre | String | Book category |
| isbn | String | Unique ISBN |
| publicationYear | Number | Publication year |
| availableCopies | Number | Available copies |
| createdBy | ObjectId | User who created the book |
| timestamps | Date | Creation and update dates |

## 📊 HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## 🧪 API Testing

The API endpoints are tested using **Postman**.

Testing includes:

- User registration and login
- JWT authentication
- Access to protected routes
- Book CRUD operations
- Duplicate ISBN handling
- Required field validation
- Resource not found handling

## 🎯 Project Objectives

This project was developed to practice and demonstrate:

- REST API development
- MVC architecture
- Backend application structure
- MongoDB database integration
- Authentication and authorization concepts
- API testing and error handling

## 👩‍💻 Author

**Rim Kadi**

Information Systems Development Student

---

*Developed to demonstrate practical Backend Development skills.*