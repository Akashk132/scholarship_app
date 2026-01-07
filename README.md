# Scholarship Management Application

A full-stack scholarship management system with student applications and admin controls.

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB (running locally or connection string in `.env`)
- npm

### Installation

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Run Servers

**Terminal 1 - Backend:**
```bash
cd backend
node server.js
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

## 📋 Features

### Student Features
- **Register & Login** - Create student account with profile
- **Browse Scholarships** - Search and filter scholarships
- **Apply** - Apply for scholarships
- **Dashboard** - Track application status (Pending/Approved/Rejected)

### Admin Features
- **Admin Registration** - Register with secret code (`2026`)
- **Admin Login** - Secure admin portal
- **Manage Scholarships** - Create, edit, delete scholarships
- **Review Applications** - Accept or reject student applications
- **Dashboard Stats** - View total scholarships, applications, students

## 🔐 Login Credentials

### Create Accounts
1. Go to **http://localhost:3000**
2. **Students**: Click "Register" to create account
3. **Admins**: Go to **/admin/register**, enter secret code: `2026`

### Admin Login
- URL: **http://localhost:3000/admin/login**
- Use credentials created during admin registration

## 📁 Project Structure

```
scholarship-app/
├── backend/
│   ├── models/           # User, Scholarship schemas
│   ├── controllers/      # Auth, Scholarship, Admin logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication, Authorization
│   ├── server.js        # Express server
│   └── .env             # Environment variables
└── frontend/
    ├── src/
    │   ├── pages/       # Login, Register, Dashboard, Admin pages
    │   ├── components/  # Navbar, Cards, Spinner
    │   ├── context/     # AuthContext
    │   ├── api.js       # API client configuration
    │   └── App.js       # Main routing
    └── package.json
```

## 🔑 Key Endpoints

### Authentication
- `POST /api/auth/register` - Student registration
- `POST /api/auth/register/admin` - Admin registration
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Scholarships
- `GET /api/scholarships` - List all scholarships
- `POST /api/scholarships` - Create (admin only)
- `PUT /api/scholarships/:id` - Update (admin only)
- `DELETE /api/scholarships/:id` - Delete (admin only)
- `POST /api/scholarships/:id/apply` - Apply (student)

### Admin
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/applications` - All applications
- `POST /api/admin/applications/review` - Review application

## ⚙️ Configuration

Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scholarship-app
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
ADMIN_SECRET_CODE=2026
```

## 🐛 Troubleshooting

**Port already in use:**
```bash
taskkill /F /IM node.exe  # Windows
# or
killall node              # Mac/Linux
```

**MongoDB not connected:**
- Ensure MongoDB is running locally
- Check `MONGODB_URI` in `.env`

**API errors:**
- Verify both backend and frontend are running
- Check browser console for error details
- Restart both servers

## 📊 Database Schema

### User
- fullName, email, password (hashed)
- phone, dateOfBirth, gender, address
- role: 'student' | 'admin'
- appliedScholarships: [{ scholarshipId, status, appliedAt }]

### Scholarship
- title, description, amount, deadline
- category: Merit-Based | Need-Based | Athletic | Arts | STEM | Other
- provider: { name, website, contact }
- appliers: [{ userId, appliedAt, status }]

## 🎯 Workflow

1. **Student Flow:**
   - Register → Browse Scholarships → Apply → Check Dashboard Status

2. **Admin Flow:**
   - Register with code → Login → Manage Scholarships → Review Applications → Accept/Reject

## 📝 Notes

- All passwords are hashed using bcryptjs
- JWT tokens expire in 30 days
- Admin secret code default: `2026` (change in `.env`)
- Student applications default to "Pending" status
- Only admins can create/edit/delete scholarships

## 🚀 Deployment

For production:
1. Change `JWT_SECRET` in `.env`
2. Update `MONGODB_URI` to production database
3. Set `NODE_ENV=production`
4. Build frontend: `npm run build`
5. Deploy to hosting platform

---

**Version:** 1.0.0 | **Last Updated:** January 7, 2026
