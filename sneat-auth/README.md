# Sneat Auth System

A complete authentication system built with **Node.js**, **Express**, and **Bootstrap 5** based on the Sneat template design.

## Features

- ✅ User Registration
- ✅ User Login/Logout
- ✅ Protected Routes (Dashboard)
- ✅ Profile Management
- ✅ Profile Image Upload (with Multer)
- ✅ Password Reset/Change
- ✅ Secure Password Hashing (bcryptjs)
- ✅ Session Management with Cookies
- ✅ Responsive Bootstrap 5 UI
- ✅ CDN-based CSS/JS (No large file dependencies)

## Project Structure

```
sneat-auth/
├── app.js                          # Main Express application
├── package.json                    # NPM dependencies
├── .env                           # Environment variables
├── .gitignore                     # Git ignore file
├── config/
│   └── database.js                # Database operations (JSON file)
├── middleware/
│   └── authMiddleware.js          # Authentication middleware
├── routes/
│   ├── authentication/
│   │   └── authRoutes.js          # Login/Register routes
│   ├── profile-update/
│   │   └── profileRoutes.js       # Profile update routes
│   └── password-reset/
│       └── passwordRoutes.js      # Password reset routes
├── views/
│   ├── home.ejs                   # Home page
│   ├── dashboard.ejs              # Dashboard (protected)
│   ├── 404.ejs                    # 404 page
│   ├── auth/
│   │   ├── login.ejs              # Login page
│   │   └── register.ejs           # Registration page
│   ├── profile/
│   │   └── profile.ejs            # Profile management page
│   └── password-reset/
│       ├── forgot-password.ejs    # Forgot password page
│       └── reset-password.ejs     # Reset password page
├── public/
│   ├── css/                       # Custom CSS (if needed)
│   ├── js/                        # Custom JavaScript (if needed)
│   └── images/                    # Static images
├── uploads/                       # User profile images (created on upload)
└── db/                           # Database files (JSON) - auto-created

```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Step 1: Install Dependencies

```bash
cd sneat-auth
npm install
```

### Step 2: Configure Environment Variables

Edit `.env` file and update as needed:

```env
PORT=3000
NODE_ENV=development
SECRET_KEY=your_secret_key
UPLOAD_PATH=./uploads
```

### Step 3: Create Required Directories

The following directories are auto-created:
- `db/` - Contains users.json (database file)
- `uploads/` - Stores user profile images

### Step 4: Start the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will run on `http://localhost:3000`

## Usage

### Routes

#### Public Routes
| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page |
| `/auth/register` | GET/POST | User registration |
| `/auth/login` | GET/POST | User login |
| `/password/forgot` | GET/POST | Forgot password request |
| `/password/reset/:email` | GET/POST | Reset password |

#### Protected Routes (Requires Login)
| Route | Method | Description |
|-------|--------|-------------|
| `/dashboard` | GET | User dashboard |
| `/profile` | GET/POST | User profile page |
| `/profile/update` | POST | Update profile information |
| `/profile/upload-image` | POST | Upload profile image |
| `/password/reset/:email` | GET/POST | Reset password for logged-in user |
| `/logout` | GET | User logout |

### Authentication Flow

1. **Registration**: New users register with email and password
2. **Login**: Users login with registered email and password
3. **Dashboard**: After login, users are redirected to dashboard
4. **Profile Management**: Users can update profile info and upload profile image
5. **Password Reset**: Users can change their password
6. **Logout**: Users can logout and return to home page

## Database

The application uses a **JSON file-based database** (`db/users.json`) for simplicity.

### User Data Structure

```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "password": "bcrypt-hashed-password",
  "firstName": "John",
  "lastName": "Doe",
  "profileImage": "/uploads/filename.jpg",
  "createdAt": "2026-04-22T10:30:00.000Z",
  "updatedAt": "2026-04-22T10:30:00.000Z"
}
```

## Security Features

1. **Password Hashing**: Uses bcryptjs for secure password storage
2. **Session Cookies**: Uses secure cookie-based session management
3. **Middleware Authentication**: Protected routes require valid user session
4. **File Upload Validation**: Only allows specific image formats (JPEG, PNG, GIF, WEBP)
5. **File Size Limits**: Max 5MB for profile images

## Technologies Used

### Backend
- **Express.js** - Web framework
- **EJS** - Templating engine
- **body-parser** - Request body parsing
- **cookie-parser** - Cookie handling
- **multer** - File upload handling
- **bcryptjs** - Password hashing
- **uuid** - Unique ID generation

### Frontend
- **Bootstrap 5** - CSS framework (CDN)
- **Font Awesome 6** - Icons (CDN)
- **Google Fonts** - Typography (CDN)

### Database
- **JSON File** - Simple file-based storage

## File Upload

Profile images are uploaded to the `uploads/` directory and referenced in user profiles.

**Allowed File Types:**
- JPEG
- PNG
- GIF
- WEBP

**Max File Size:** 5MB

## Comparison with Original Sneat Template

### Original Sneat (sneat-1.0.0)
- ✓ Static HTML template
- ✓ Bootstrap 5 CSS/JS
- ✓ Pre-built UI components
- ✗ No backend functionality
- ✗ No user authentication
- ✗ No database

### Sneat Auth (This Project)
- ✓ Dynamic Node.js backend
- ✓ User authentication system
- ✓ Database management (JSON)
- ✓ File upload functionality
- ✓ Protected routes
- ✓ Profile management
- ✓ Password management
- ✓ CDN-based assets (optimized)

## Future Enhancements

1. **Database Migration**: Replace JSON with MongoDB/PostgreSQL
2. **Email Notifications**: Send password reset/verification emails
3. **JWT Tokens**: Implement JWT for API authentication
4. **Two-Factor Authentication**: Add 2FA security layer
5. **Social Login**: Add Google/GitHub OAuth integration
6. **Admin Dashboard**: Add admin panel for user management
7. **API Documentation**: Create REST API documentation

## Troubleshooting

### Port Already in Use
Change `PORT` in `.env` file to an available port (e.g., 5001)

### Upload Not Working
Ensure `uploads/` directory has write permissions

### Database Issues
Delete `db/users.json` to reset the database

### Cookie Issues
Clear browser cookies if authentication fails

## License

MIT License - See LICENSE.md in original Sneat template

## Support

For issues or questions, refer to the code comments or create an issue.

---

**Note**: This is a demonstration project. For production use, consider:
- Using a proper database (MongoDB, PostgreSQL, etc.)
- Implementing JWT tokens
- Adding email verification
- Setting up HTTPS
- Implementing rate limiting
- Using environment-specific configurations
