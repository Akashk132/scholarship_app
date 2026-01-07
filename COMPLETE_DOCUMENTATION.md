# 📚 Scholarship Management App - Complete Technical Documentation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Project Structure](#project-structure)
3. [Technology Stack](#technology-stack)
4. [Core Concepts Explained](#core-concepts-explained)
5. [How the Application Works](#how-the-application-works)
6. [Database Design](#database-design)
7. [API Endpoints](#api-endpoints)
8. [Frontend Components](#frontend-components)
9. [Authentication Flow](#authentication-flow)
10. [Feature Explanations](#feature-explanations)
11. [Setup & Running](#setup--running)
12. [MongoDB Compass Connection](#mongodb-compass-connection)
13. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

### What is the Architecture?
The application follows a **Three-Tier Architecture** pattern:

```
┌─────────────────────────────────────────────────────┐
│          PRESENTATION LAYER (Frontend)              │
│     React 18 + Tailwind CSS (Port 3000)            │
└────────────────────┬────────────────────────────────┘
                     │ HTTP/REST API
                     │ (axios calls)
┌────────────────────▼────────────────────────────────┐
│      APPLICATION LAYER (Backend)                    │
│   Express.js + Node.js (Port 5000)                 │
│   - Controllers (business logic)                    │
│   - Routes (API endpoints)                         │
│   - Middleware (authentication, validation)        │
└────────────────────┬────────────────────────────────┘
                     │ Mongoose
                     │ (database driver)
┌────────────────────▼────────────────────────────────┐
│       DATA LAYER (Database)                         │
│   MongoDB (Local: localhost:27017)                 │
│   Database: scholarship_db                         │
└─────────────────────────────────────────────────────┘
```

### Why This Architecture?
- **Separation of Concerns**: Each layer has a specific responsibility
- **Scalability**: Layers can be scaled independently
- **Maintainability**: Easy to update and fix issues in isolated layers
- **Reusability**: Backend API can serve multiple frontends (web, mobile, etc.)

---

## Project Structure

```
scholarship-app/
│
├── backend/                          # Express.js server
│   ├── server.js                     # Entry point, Express setup
│   ├── package.json                  # Backend dependencies
│   ├── .env                          # Environment variables (SECRET!)
│   │
│   ├── config/
│   │   └── database.js               # MongoDB connection config
│   │
│   ├── models/                       # Data schemas (Mongoose)
│   │   ├── User.js                   # User account schema
│   │   └── Scholarship.js            # Scholarship schema
│   │
│   ├── controllers/                  # Business logic
│   │   ├── authController.js         # Login/Register logic
│   │   └── scholarshipController.js  # Scholarship CRUD logic
│   │
│   ├── middleware/
│   │   └── auth.js                   # JWT verification middleware
│   │
│   ├── routes/                       # API endpoints
│   │   ├── authRoutes.js             # /api/auth/* endpoints
│   │   └── scholarshipRoutes.js      # /api/scholarships/* endpoints
│   │
│   └── scripts/
│       └── seedDatabase.js           # Database initialization (12 scholarships)
│
├── frontend/                         # React application
│   ├── package.json                  # Frontend dependencies
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   │
│   ├── public/
│   │   └── index.html                # HTML template (single page)
│   │
│   └── src/
│       ├── index.js                  # React app entry point
│       ├── index.css                 # Global styles + Tailwind
│       ├── App.js                    # Main app component with routing
│       ├── api.js                    # API client (axios instance)
│       │
│       ├── context/
│       │   └── AuthContext.js        # Global authentication state
│       │
│       ├── pages/                    # Full page components
│       │   ├── Home.js               # Landing page with hero section
│       │   ├── Scholarships.js       # Browse & filter scholarships
│       │   ├── Dashboard.js          # User's applied scholarships
│       │   ├── Login.js              # Login page
│       │   └── Register.js           # Registration page
│       │
│       └── components/               # Reusable components
│           ├── Navbar.js             # Top navigation
│           ├── Footer.js             # Footer with links
│           ├── ScholarshipCard.js    # Scholarship preview card
│           └── LoadingSpinner.js     # Loading animation
│
└── Documentation files (README.md, QUICKSTART.md, etc.)
```

### Why This Structure?
- **Modular Design**: Each file has a single responsibility
- **Easy Navigation**: Obvious where to find specific functionality
- **Frontend/Backend Separation**: Can be deployed independently
- **Scalability**: Easy to add new features (new routes, controllers, pages)

---

## Technology Stack

### Backend
| Technology | Purpose | Why? |
|-----------|---------|------|
| **Node.js** | JavaScript runtime | Fast, non-blocking I/O |
| **Express.js** | Web framework | Lightweight, flexible routing |
| **MongoDB** | Database | Flexible schema, JSON-like documents |
| **Mongoose** | ODM (Object Data Mapper) | Schema validation, easy queries |
| **JWT** (jsonwebtoken) | Authentication tokens | Stateless authentication |
| **bcryptjs** | Password hashing | Secure password storage |
| **dotenv** | Environment variables | Keep secrets safe |
| **cors** | CORS middleware | Allow cross-origin requests |
| **nodemon** | Dev tool | Auto-reload on file changes |

### Frontend
| Technology | Purpose | Why? |
|-----------|---------|------|
| **React 18** | UI library | Component-based, fast rendering |
| **React Router v6** | Page routing | Client-side navigation |
| **Tailwind CSS** | Styling | Utility-first, responsive design |
| **Axios** | HTTP client | Promise-based API calls |
| **Context API** | State management | Built-in, lightweight |
| **react-icons** | Icon library | Beautiful icon set |
| **date-fns** | Date formatting | Lightweight date manipulation |

---

## Core Concepts Explained

### 1. **REST API**
**What**: Representational State Transfer - A way to communicate between frontend and backend.

**How it works**:
```
Frontend                Backend
   │                      │
   ├─ POST /register ────>│  Create new user
   │                      │
   ├─ GET /scholarships ─>│  Fetch all scholarships
   │                      │
   ├─ POST /apply ──────>│  Apply for scholarship
   │                      │
   └─ GET /dashboard ───>│  Get user's applications
```

**Example API Call**:
```javascript
// Frontend making request
const response = await axios.post(
  'http://localhost:5000/api/auth/register',
  {
    email: 'student@example.com',
    password: 'secure123'
  }
);
```

---

### 2. **JWT (JSON Web Tokens)**
**What**: A token-based authentication system that keeps users logged in.

**How it works**:
```
1. User logs in
   └─> Backend generates JWT token
       └─> Token contains: { userId, email, expiresAt }
           └─> Token is encrypted with a secret key

2. User stores token in localStorage (browser)
   └─> Token sent with every subsequent request in header:
       Authorization: Bearer <token>

3. Backend verifies token on protected routes
   └─> If valid → allow access
   └─> If invalid/expired → deny access (401 error)
```

**Token Structure**:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJpZCI6IjEyMzQ1IiwiZW1haWwiOiJ1c2VyQGV4YW1wbGUuY29tIn0.
TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ

Header.Payload.Signature
```

**Why use JWT?**
- Stateless (no session database needed)
- Secure (encrypted signature)
- Works for mobile and web apps
- Prevents CSRF attacks

---

### 3. **Password Hashing (bcryptjs)**
**What**: Converting plain-text passwords into irreversible hashes.

**How it works**:
```
User enters: "myPassword123"
          ↓
      bcryptjs hashing
          ↓
Stored in DB: "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3X..."

When user logs in:
  Compare entered "myPassword123" → hash from DB
  If hashes match → Login successful
```

**Why not store plain passwords?**
- If database is hacked, passwords are not exposed
- Passwords cannot be reversed from hash
- Each hash is unique (salt) even for same password

---

### 4. **MongoDB & Documents**
**What**: A NoSQL database that stores data as JSON-like documents.

**Comparison**:
```
Traditional SQL:          MongoDB:
┌─────────┐             ┌──────────────────┐
│ Table   │             │ Collection       │
├─────────┤             ├──────────────────┤
│ Rows    │             │ Documents (JSON) │
│ Columns │             │ Fields (dynamic) │
└─────────┘             └──────────────────┘
```

**Example Document**:
```javascript
// MongoDB document
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  title: "Merit Excellence Scholarship",
  amount: 10000,
  deadline: ISODate("2026-06-30"),
  eligibility: {
    minGPA: 3.8,
    fieldOfStudy: ["Engineering", "Computer Science"]
  },
  appliers: 45
}
```

**Why MongoDB?**
- Flexible schema (can add fields without migration)
- Stores nested data easily (eligibility object)
- Great for prototyping and iteration
- Integrates seamlessly with Node.js/JavaScript

---

### 5. **Context API (State Management)**
**What**: A way to share data across all components without passing props.

**Traditional Props (Drilling)** - ❌ Messy:
```
App
├── Layout
│   ├── Navbar
│   │   └── User (needs user data!)
│   └── Content
│       └── Dashboard (needs user data!)
└── Footer

// User data has to travel through Layout → Content → Dashboard
```

**Context API** - ✅ Clean:
```
App
└── AuthProvider (provides user data to all children)
    ├── Navbar (accesses via useAuth hook)
    ├── Dashboard (accesses via useAuth hook)
    └── Footer (accesses via useAuth hook)

// Any component can access AuthContext without props!
```

---

## How the Application Works

### User Registration Flow
```
1. User visits http://localhost:3000/register
   ↓
2. Fills form (email, password, profile info)
   ↓
3. Clicks "Create Account"
   ↓
4. Frontend validates inputs
   ↓
5. Calls API: POST /api/auth/register
   {
     email: "student@example.com",
     password: "securePassword123",
     fullName: "John Doe",
     gpa: 3.8,
     ...
   }
   ↓
6. Backend (authController.register):
   - Validates required fields
   - Hashes password with bcryptjs
   - Creates user document in MongoDB
   - Generates JWT token (30 days expiry)
   ↓
7. Backend returns: { token, user, message: "Registration successful" }
   ↓
8. Frontend stores token in localStorage
   ↓
9. AuthContext updates: user is logged in
   ↓
10. Redirects to Dashboard (ProtectedRoute)
```

### User Login Flow
```
1. User visits /login
   ↓
2. Enters email & password
   ↓
3. Frontend calls: POST /api/auth/login
   {
     email: "student@example.com",
     password: "securePassword123"
   }
   ↓
4. Backend (authController.login):
   - Finds user by email
   - Compares entered password with stored hash
   - If match: generates JWT token
   - If no match: returns 401 error
   ↓
5. Frontend stores token, updates AuthContext
   ↓
6. Redirects to Dashboard
```

### Scholarship Browsing Flow
```
1. User visits /scholarships page
   ↓
2. Page loads, calls: GET /api/scholarships
   (with optional filters: amount, category, search)
   ↓
3. Backend (scholarshipController.getAllScholarships):
   - Builds MongoDB query with filters
   - Returns all matching scholarships
   ↓
4. Frontend displays in grid using ScholarshipCard component
   ↓
5. User enters search term or filters
   ↓
6. Frontend re-fetches with new params:
   GET /api/scholarships?search=STEM&minAmount=5000&category=STEM
   ↓
7. Results update in real-time
```

### Apply for Scholarship Flow
```
1. User sees scholarship card
   ↓
2. Clicks "Apply Now" button
   ↓
3. Frontend sends: POST /api/scholarships/:id/apply
   (with JWT token in Authorization header)
   ↓
4. Backend auth middleware verifies token
   ↓
5. Backend (scholarshipController.applyForScholarship):
   - Checks if already applied (prevent duplicates)
   - Adds user to scholarship's appliers array
   - Adds scholarship to user's applied scholarships
   ↓
6. Updates MongoDB documents
   ↓
7. Returns: { message: "Applied successfully" }
   ↓
8. Frontend:
   - Shows success toast/alert
   - Button becomes disabled "Already Applied"
   ↓
9. User can see this application in Dashboard
```

### Dashboard View Flow
```
1. User visits /dashboard
   ↓
2. Page calls: GET /api/scholarships/applied
   (Backend reads from user.appliedScholarships)
   ↓
3. Returns array of scholarship IDs user applied for
   ↓
4. Frontend displays:
   - Total applications count
   - Total award amount if won
   - List of applications with status
   ↓
5. Shows statistics:
   - Total Applied
   - Pending
   - Approved
   - Total Scholarship Amount
```

---

## Database Design

### User Schema
```javascript
{
  _id: ObjectId,
  fullName: String,           // e.g., "John Doe"
  email: String,              // e.g., "john@example.com" (unique)
  password: String,           // bcrypt hashed
  phone: String,              // e.g., "+1234567890"
  dateOfBirth: Date,
  gender: String,             // "Male", "Female", "Other"
  address: String,
  city: String,
  state: String,
  zipCode: String,
  educationLevel: String,     // "High School", "Bachelor", "Master"
  gpa: Number,                // 0-4.0
  fieldOfStudy: String,       // e.g., "Computer Science"
  appliedScholarships: [       // Array of scholarship IDs
    {
      scholarshipId: ObjectId,
      appliedDate: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Scholarship Schema
```javascript
{
  _id: ObjectId,
  title: String,              // e.g., "Merit Excellence Scholarship"
  description: String,        // Long description of scholarship
  amount: Number,             // Award amount in dollars
  deadline: Date,             // Application deadline
  image: String,              // Image URL
  eligibility: {
    minGPA: Number,           // Minimum GPA required
    educationLevel: [String], // e.g., ["Bachelor", "Master"]
    fieldOfStudy: [String]    // e.g., ["Engineering", "CS"]
  },
  requirements: [String],     // List of requirements
  benefits: [String],         // What students get
  provider: {
    name: String,
    website: String,
    contact: String
  },
  category: String,           // e.g., "STEM", "Merit-Based"
  featured: Boolean,          // Show on homepage?
  awardCount: Number,         // Number of awards available
  createdAt: Date,
  updatedAt: Date
}
```

### Database Relationships
```
User ────────────────────────── Scholarship
  1 user can apply to          1 scholarship can have
  multiple scholarships        multiple applicants
```

---

## API Endpoints

### Authentication Endpoints
```
POST   /api/auth/register
  Input:  { email, password, fullName, phone, ... }
  Output: { token, user, message }
  Purpose: Create new account

POST   /api/auth/login
  Input:  { email, password }
  Output: { token, user, message }
  Purpose: Authenticate user

GET    /api/auth/me (Protected)
  Input:  JWT token in header
  Output: { user data }
  Purpose: Get current logged-in user

PUT    /api/auth/me (Protected)
  Input:  { updated user fields }
  Output: { user data }
  Purpose: Update profile
```

### Scholarship Endpoints
```
GET    /api/scholarships
  Query:  ?search=term&minAmount=5000&category=STEM
  Output: [ scholarship objects ]
  Purpose: Get all scholarships with filters

GET    /api/scholarships/featured
  Output: [ 3-4 featured scholarship objects ]
  Purpose: Get scholarships for homepage

GET    /api/scholarships/:id
  Output: { scholarship object }
  Purpose: Get single scholarship details

POST   /api/scholarships/:id/apply (Protected)
  Output: { message: "Applied successfully" }
  Purpose: Apply for scholarship

GET    /api/scholarships/applied (Protected)
  Output: [ scholarship objects user applied for ]
  Purpose: Get user's applications
```

---

## Frontend Components

### Navbar Component
```
┌────────────────────────────────────────┐
│ 🎓 Scholarship Hub  │ Home │ Scholarships
│                     │ Profile │ Logout
└────────────────────────────────────────┘
```

**What it does**:
- Shows logo and app name
- Navigation links
- User profile dropdown
- Mobile hamburger menu

**Key Code**:
```javascript
const { user, logout } = useAuth();

return (
  <nav className="bg-purple-600 p-4 flex justify-between items-center">
    <h1>Scholarship Hub</h1>
    {user ? (
      <button onClick={logout}>Logout</button>
    ) : (
      <Link to="/login">Login</Link>
    )}
  </nav>
);
```

---

### ScholarshipCard Component
```
┌────────────────────────────┐
│ [Image of scholarship]     │
│ ─────────────────────────  │
│ $10,000  Merit Scholarship │
│ STEM | 45 applicants       │
│ ⏰ 145 days left           │
│ ┌──────────────────────┐   │
│ │  Apply Now Button    │   │
│ └──────────────────────┘   │
└────────────────────────────┘
```

**What it does**:
- Displays scholarship in a card
- Shows amount, category, deadline
- Apply button (disabled if already applied)
- Calculates days until deadline

**Key Features**:
```javascript
const daysLeft = Math.ceil(
  (new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24)
);

const isApplied = appliedIds.includes(scholarship._id);

return (
  <div className="border rounded-lg p-4">
    <h3>{scholarship.title}</h3>
    <p className="text-green-600 font-bold">${scholarship.amount}</p>
    <p className="text-sm text-gray-500">⏰ {daysLeft} days left</p>
    <button
      onClick={() => applyForScholarship(scholarship._id)}
      disabled={isApplied}
    >
      {isApplied ? 'Already Applied' : 'Apply Now'}
    </button>
  </div>
);
```

---

### AuthContext (State Management)
```javascript
// Global authentication state
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email, password) => {
    const { data } = await api.login({ email, password });
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Usage in components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

**Why this pattern?**
- Any component can access `user` and `token` via `useAuth()`
- Avoids prop drilling
- Centralized authentication logic
- Easy to add features (remember me, refresh token, etc.)

---

## Authentication Flow

### How Security Works

```
1. PASSWORD PROTECTION
   ├─ User enters password: "myPassword123"
   ├─ bcryptjs adds random salt: creates unique hash
   ├─ Hash stored in database (not password!)
   └─ If database hacked, passwords safe ✓

2. JWT TOKEN
   ├─ After login, server generates JWT
   ├─ Token contains: userId, email, expiration
   ├─ Token encrypted with server's secret key
   ├─ Sent to frontend, stored in localStorage
   ├─ Frontend sends token with each request
   └─ Server verifies token before giving access ✓

3. PROTECTED ROUTES
   ├─ Some routes need authentication (e.g., /dashboard)
   ├─ Middleware checks if token exists & is valid
   ├─ If invalid → 401 Unauthorized error
   ├─ Frontend redirects to /login
   └─ User must login to access ✓

4. TOKEN EXPIRATION
   ├─ JWT expires after 30 days
   ├─ User must login again after expiration
   ├─ Prevents long-term token misuse ✓
```

### Middleware Protection
```javascript
// backend/middleware/auth.js
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next(); // Allow request to continue
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Usage in routes
router.get('/applied', protect, getUserAppliedScholarships);
// Only runs getUserAppliedScholarships if token is valid ✓
```

---

## Feature Explanations

### 1. **Advanced Scholarship Filtering**
```javascript
// Frontend sends filters
GET /api/scholarships?
  search=STEM&
  minAmount=5000&
  maxAmount=15000&
  category=STEM&
  deadline=2026-08-01

// Backend builds MongoDB query
const query = {};

if (search) {
  query.$or = [
    { title: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];
}

if (minAmount) query.amount = { ...query.amount, $gte: minAmount };
if (maxAmount) query.amount = { ...query.amount, $lte: maxAmount };
if (category) query.category = category;

const scholarships = await Scholarship.find(query);
```

**Why $regex and $gte?**
- `$regex`: Search anywhere in text (case-insensitive)
- `$gte`: Greater than or equal (range queries)
- `$lte`: Less than or equal (range queries)

---

### 2. **Prevent Duplicate Applications**
```javascript
// When user applies:
const applyForScholarship = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if already applied
  const alreadyApplied = await User.findOne({
    _id: userId,
    'appliedScholarships.scholarshipId': id
  });

  if (alreadyApplied) {
    return res.status(400).json({ error: 'Already applied' });
  }

  // Add to applications
  await User.updateOne(
    { _id: userId },
    { $push: { appliedScholarships: { scholarshipId: id, appliedDate: new Date() } } }
  );

  res.json({ message: 'Applied successfully' });
};
```

**Benefits**:
- Prevents accidental double-applications
- Maintains data integrity
- User feedback (button shows "Already Applied")

---

### 3. **Featured Scholarships on Homepage**
```javascript
// Show only top scholarships on homepage
const getFeaturedScholarships = async (req, res) => {
  const featured = await Scholarship.find({ featured: true })
    .limit(4);
  
  res.json(featured);
};

// In Homepage component
useEffect(() => {
  const fetchFeatured = async () => {
    const { data } = await api.getFeaturedScholarships();
    setScholarships(data);
  };
  fetchFeatured();
}, []);
```

---

### 4. **Application Tracking in Dashboard**
```javascript
// User sees their applications with stats
const stats = {
  totalApplications: appliedScholarships.length,
  totalAmount: appliedScholarships.reduce((sum, s) => sum + s.amount, 0),
  pending: appliedScholarships.filter(s => s.status === 'pending').length,
  approved: appliedScholarships.filter(s => s.status === 'approved').length
};

// Display in cards
<div className="grid grid-cols-4 gap-4">
  <Card title="Total Applied" value={stats.totalApplications} />
  <Card title="Total Award" value={`$${stats.totalAmount}`} />
  <Card title="Pending" value={stats.pending} />
  <Card title="Approved" value={stats.approved} />
</div>
```

---

## Setup & Running

### Prerequisites
```
1. Node.js v14+ (download from nodejs.org)
2. MongoDB (download from mongodb.com)
3. MongoDB Compass (optional, for viewing database)
```

### Step 1: Install Backend Dependencies
```bash
cd scholarship-app/backend
npm install
```

### Step 2: Create .env File
```
# scholarship-app/backend/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scholarship_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_2024
NODE_ENV=development
```

### Step 3: Start MongoDB
```bash
# Windows
mongod --dbpath C:\data\db

# macOS/Linux
mongod
```

### Step 4: Seed Database
```bash
cd scholarship-app/backend
node scripts/seedDatabase.js

# Output should show:
# Connected to MongoDB
# 12 scholarships inserted successfully
```

### Step 5: Start Backend Server
```bash
cd scholarship-app/backend
npm run dev

# Should output:
# Server running on port 5000
# MongoDB Connected: localhost
```

### Step 6: Install Frontend Dependencies
```bash
cd scholarship-app/frontend
npm install
```

### Step 7: Start Frontend Server
```bash
cd scholarship-app/frontend
npm start

# Opens automatically at http://localhost:3000
```

### Step 8: Access Application
```
Open browser → http://localhost:3000
Ready to register and use! 🎉
```

---

## MongoDB Compass Connection

### What is MongoDB Compass?
A **GUI tool to visualize and manage MongoDB data** - like Excel for databases.

### Download & Install
1. Visit: https://www.mongodb.com/products/compass
2. Download for your OS (Windows, macOS, Linux)
3. Install and run Compass

### Connect to Local Database

**Step 1: Get MongoDB Connection String**
```
mongodb://localhost:27017
```

**Step 2: Open MongoDB Compass**
- Click "New Connection"
- Paste connection string
- Click "Connect"

**Step 3: View Your Data**
```
Left sidebar:
├── scholarship_db (your database)
│   ├── users (user accounts)
│   │   └── 12 documents (registered users)
│   └── scholarships (scholarship listings)
│       └── 12 documents (scholarships in system)
```

### Browse Scholarships
1. Click `scholarship_db` → `scholarships`
2. See all 12 scholarships as JSON documents
3. Click any document to view full details
4. Edit directly in Compass if needed

### Add New Scholarship via Compass
1. Click "INSERT DOCUMENT" button
2. Paste JSON:
```json
{
  "title": "New Scholarship",
  "amount": 5000,
  "deadline": new Date("2026-12-31"),
  "eligibility": {
    "minGPA": 3.0,
    "educationLevel": ["Bachelor"],
    "fieldOfStudy": ["Any"]
  },
  "category": "Merit-Based",
  "featured": false
}
```
3. Click "Insert"
4. Scholarship appears in app immediately!

### Monitor Applications
1. Click `users` collection
2. Find a user
3. Expand `appliedScholarships` array
4. See all scholarships they applied for!

---

## Troubleshooting

### Problem: "Network Error" when registering
**Cause**: Backend not running
**Solution**:
```bash
# Terminal 1: Start MongoDB
mongod --dbpath C:\data\db

# Terminal 2: Start Backend
cd scholarship-app/backend
npm run dev

# Terminal 3: Start Frontend
cd scholarship-app/frontend
npm start
```

---

### Problem: "Cannot find module" errors
**Cause**: Dependencies not installed
**Solution**:
```bash
# Backend
cd scholarship-app/backend
npm install

# Frontend
cd scholarship-app/frontend
npm install
```

---

### Problem: MongoDB connection fails
**Cause**: MongoDB not running or data directory doesn't exist
**Solution**:
```bash
# Create data directory (Windows)
mkdir C:\data\db

# Create data directory (macOS/Linux)
mkdir -p /data/db

# Start MongoDB with correct path
mongod --dbpath C:\data\db
```

---

### Problem: "Compiled with warnings" in frontend
**This is OK!** Just ESLint style suggestions, not errors.
- App still works fine
- Can be fixed later if desired

---

### Problem: Frontend shows 404 (page not found)
**Cause**: React Router issue
**Solution**:
1. Check you're at `http://localhost:3000` (not 5000)
2. Reload page (Ctrl+R)
3. Clear browser cache (Ctrl+Shift+Delete)

---

### Problem: "Invalid token" error after login
**Cause**: Token expired or corrupted
**Solution**:
1. Clear localStorage:
   - Open DevTools (F12)
   - Go to Application tab
   - Click "Local Storage"
   - Delete all entries
2. Logout and login again

---

## Summary

This application demonstrates a complete, modern full-stack development:

✅ **Backend**: Express.js REST API with MongoDB
✅ **Frontend**: React with Context API for state
✅ **Authentication**: Secure JWT + bcrypt passwords
✅ **Database**: 12 scholarships with filtering
✅ **Features**: Apply, track, browse, filter
✅ **Responsive**: Works on desktop, tablet, mobile
✅ **Professional**: Production-ready code structure

**Total Tech**: 15+ technologies working together seamlessly!

---

## Next Steps to Learn More

1. **Modify scholarships**: Edit `backend/scripts/seedDatabase.js`
2. **Change colors**: Edit `frontend/tailwind.config.js`
3. **Add features**: Create new routes, pages, components
4. **Deploy**: Push to Heroku, Vercel, AWS, etc.
5. **Add database**: Move from local MongoDB to MongoDB Atlas (cloud)

---

**Questions?** Check individual documentation files:
- QUICKSTART.md - Fast setup guide
- README.md - Project overview
- PROJECT_OVERVIEW.md - Feature list
- TROUBLESHOOTING.md - Common issues

**Happy coding!** 🚀
