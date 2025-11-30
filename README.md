# News Website Backend API

A RESTful API for a news website built with MERN stack, allowing admins to create, update, and delete news articles, while visitors can view published news.

## Features

- ✅ Admin authentication (Register/Login)
- ✅ JWT-based authentication
- ✅ Create, Read, Update, Delete news articles
- ✅ Category-based news filtering
- ✅ Search functionality
- ✅ Pagination support
- ✅ View tracking for news articles
- ✅ Admin-only routes protection

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   Copy `.env.example` to `.env` and update the values:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/news-website
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system.

4. **Run the server:**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new admin
  ```json
  {
    "name": "Admin Name",
    "email": "admin@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login admin
  ```json
  {
    "email": "admin@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/me` - Get current user (Protected)

### News

#### Public Routes

- `GET /api/news` - Get all published news
  - Query params: `page`, `limit`, `category`, `search`
  - Example: `/api/news?page=1&limit=10&category=Technology&search=AI`

- `GET /api/news/:id` - Get single news article

#### Admin Routes (Protected)

- `POST /api/news` - Create news article
  ```json
  {
    "title": "News Title",
    "content": "Full news content here...",
    "summary": "Brief summary of the news",
    "category": "Technology",
    "image": "https://example.com/image.jpg",
    "isPublished": true
  }
  ```

- `PUT /api/news/:id` - Update news article

- `DELETE /api/news/:id` - Delete news article

- `GET /api/news/admin/all` - Get all news (including unpublished)

## Categories

Available news categories:
- Technology
- Sports
- Politics
- Business
- Entertainment
- Health
- Science
- Other

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Error Handling

All errors are returned in the following format:
```json
{
  "success": false,
  "message": "Error message"
}
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

### Paginated Response
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": []
}
```

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Authentication logic
│   └── newsController.js  # News CRUD logic
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── errorHandler.js    # Error handling
├── models/
│   ├── User.js            # User schema
│   └── News.js            # News schema
├── routes/
│   ├── auth.js            # Auth routes
│   └── news.js            # News routes
├── .env.example           # Environment variables template
├── .gitignore
├── package.json
├── README.md
└── server.js              # Main server file
```

## License

ISC
