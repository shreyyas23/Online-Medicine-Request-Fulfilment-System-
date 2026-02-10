# MedTrack - Project File Structure

## 📂 Complete File Listing

```
medicine-request-tracker/
│
├── 📄 package.json                    # Project dependencies and scripts
├── 📄 .env.example                    # Environment configuration template
├── 📄 .gitignore                      # Git ignore rules
├── 📄 README.md                       # Complete project documentation
├── 📄 QUICKSTART.md                   # Quick setup guide
├── 📄 server.js                       # Main application server
├── 📄 setup.js                        # Database setup script
│
├── 📁 config/
│   └── 📄 database.js                 # Database configuration and connection
│
├── 📁 models/                         # Database models (Sequelize ORM)
│   ├── 📄 User.js                     # User model with authentication
│   ├── 📄 MedicineRequest.js          # Medicine request model
│   ├── 📄 Order.js                    # Order model
│   └── 📄 index.js                    # Model associations and exports
│
├── 📁 controllers/                    # Business logic layer
│   ├── 📄 authController.js           # Authentication logic
│   ├── 📄 requestController.js        # Medicine request operations
│   └── 📄 orderController.js          # Order management logic
│
├── 📁 middleware/                     # Express middleware
│   └── 📄 auth.js                     # JWT authentication & authorization
│
├── 📁 routes/                         # API route definitions
│   ├── 📄 authRoutes.js               # Authentication routes
│   ├── 📄 requestRoutes.js            # Medicine request routes
│   └── 📄 orderRoutes.js              # Order routes
│
├── 📁 public/                         # Frontend files
│   ├── 📄 index.html                  # Single-page application HTML
│   └── 📄 app.js                      # Frontend JavaScript logic
│
├── 📁 database/                       # Database references
│   └── 📄 schema.sql                  # SQL schema reference
│
└── 📁 docs/                           # Documentation
    └── 📄 API.md                      # Complete API documentation
```

## 📋 File Descriptions

### Root Level Files

**package.json**
- Lists all Node.js dependencies
- Defines npm scripts (start, dev, setup)
- Project metadata

**.env.example**
- Template for environment variables
- Copy to `.env` and configure for your environment
- Contains database credentials, JWT secret, etc.

**.gitignore**
- Specifies files to ignore in Git
- Prevents sensitive files from being committed

**README.md**
- Complete project documentation
- Installation instructions
- API overview
- Feature descriptions

**QUICKSTART.md**
- Step-by-step quick setup guide
- Perfect for first-time setup
- Includes test credentials

**server.js**
- Main application entry point
- Express server configuration
- Routes registration
- Error handling

**setup.js**
- Database initialization script
- Creates tables via Sequelize
- Seeds initial data
- Creates test users

### Configuration

**config/database.js**
- Sequelize database connection
- Connection pooling
- Database authentication test

### Models (Database Schema)

**models/User.js**
- User account model
- Password hashing (bcrypt)
- Role-based access (admin, pharmacist, patient)
- Authentication methods

**models/MedicineRequest.js**
- Medicine request model
- Auto-generates request numbers
- Status tracking
- Priority levels

**models/Order.js**
- Order fulfillment model
- Auto-generates order numbers
- Payment tracking
- Delivery management

**models/index.js**
- Defines relationships between models
- User ↔ Requests (one-to-many)
- Request ↔ Order (one-to-one)
- Exports all models

### Controllers (Business Logic)

**controllers/authController.js**
- User registration
- User login
- JWT token generation
- Current user retrieval

**controllers/requestController.js**
- Create medicine requests
- List requests (role-filtered)
- Update request status
- Delete requests
- View single request

**controllers/orderController.js**
- Create orders from requests
- List orders (role-filtered)
- Update order status
- Update payment status
- View single order

### Middleware

**middleware/auth.js**
- JWT token verification
- User authentication
- Role-based authorization
- Token generation utility

### Routes (API Endpoints)

**routes/authRoutes.js**
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

**routes/requestRoutes.js**
- GET /api/requests
- POST /api/requests
- GET /api/requests/:id
- PUT /api/requests/:id/status
- DELETE /api/requests/:id

**routes/orderRoutes.js**
- GET /api/orders
- POST /api/orders
- GET /api/orders/:id
- PUT /api/orders/:id/status
- PUT /api/orders/:id/payment

### Frontend

**public/index.html**
- Single-page application
- Professional medical-themed design
- Responsive layout
- Modal forms
- Dashboard interface

**public/app.js**
- Frontend application logic
- API communication
- State management
- Dynamic UI rendering
- Authentication handling

### Database

**database/schema.sql**
- SQL schema reference
- Manual database creation option
- Table structure documentation

### Documentation

**docs/API.md**
- Complete API documentation
- Request/response examples
- Error codes
- Authentication details
- All endpoint specifications

## 🎯 Key Features by File

### Authentication & Security
- **User.js**: Password hashing with bcrypt
- **auth.js**: JWT token verification
- **authController.js**: Login/register logic

### Medicine Request Tracking
- **MedicineRequest.js**: Request data model
- **requestController.js**: CRUD operations
- **requestRoutes.js**: API endpoints

### Order Fulfillment
- **Order.js**: Order data model
- **orderController.js**: Order processing
- **orderRoutes.js**: API endpoints

### User Interface
- **index.html**: Professional medical theme
- **app.js**: Dynamic, role-based interface

## 🔧 Technologies Used

### Backend Stack
- **Node.js**: Runtime environment
- **Express.js**: Web framework (server.js)
- **Sequelize**: ORM (models/)
- **MySQL**: Database
- **bcryptjs**: Password hashing (User.js)
- **jsonwebtoken**: JWT auth (auth.js)
- **dotenv**: Environment config

### Frontend Stack
- **Vanilla JavaScript**: No framework dependencies
- **HTML5/CSS3**: Modern, responsive design
- **Fetch API**: HTTP requests (app.js)

## 📦 NPM Scripts

```json
{
  "start": "node server.js",        // Production start
  "dev": "nodemon server.js",       // Development with auto-reload
  "setup": "node setup.js"          // Database setup & seeding
}
```

## 🚀 Getting Started

1. Read **QUICKSTART.md** for fastest setup
2. Read **README.md** for complete documentation
3. Check **docs/API.md** for API details
4. Run `npm run setup` to initialize database
5. Run `npm run dev` to start server

## 💡 Development Workflow

1. **Models** define data structure
2. **Controllers** implement business logic
3. **Routes** expose API endpoints
4. **Middleware** handles auth & validation
5. **Frontend** consumes the API

## 🎨 Design Philosophy

- **Clean Code**: Well-organized, commented
- **Separation of Concerns**: MVC architecture
- **RESTful API**: Standard HTTP methods
- **Security First**: JWT, password hashing, role-based access
- **User-Friendly**: Intuitive interface
- **Production-Ready**: Error handling, validation

---

**Need help?** Check README.md or QUICKSTART.md!
