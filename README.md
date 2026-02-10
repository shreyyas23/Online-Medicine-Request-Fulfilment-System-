# MedTrack - Medicine Request Tracking & Order Fulfillment Platform

A comprehensive full-stack web application for managing medicine requests and order fulfillment with role-based access control, built using Node.js, Express, Sequelize, and SQL.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure JWT-based authentication with password hashing
- **Role-Based Access Control**: Three user roles (Admin, Pharmacist, Patient) with different permissions
- **Medicine Request Management**: Create, track, and manage medicine requests
- **Order Fulfillment**: Process approved requests into orders with payment tracking
- **Status Tracking**: Real-time status updates for requests and orders
- **Dashboard Analytics**: Overview statistics for requests and orders

### User Roles & Permissions

#### Patient
- Create medicine requests
- View own requests and orders
- Track request status
- Delete pending requests

#### Pharmacist
- View all medicine requests
- Update request status
- Create orders from approved requests
- Manage order fulfillment
- Update payment status

#### Admin
- All pharmacist permissions
- Full system access
- User management capabilities

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for database management
- **MySQL** - Relational database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

### Frontend
- **Vanilla JavaScript** - Client-side logic
- **HTML5/CSS3** - Modern, responsive UI
- **Custom Design System** - Professional medical-themed interface

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn package manager

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd medicine-request-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Configuration

Create a MySQL database:
```sql
CREATE DATABASE medicine_tracker;
```

### 4. Environment Configuration

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=medicine_tracker
DB_PORT=3306

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

CLIENT_URL=http://localhost:3000
```

### 5. Database Setup

Run the setup script to create tables and seed initial data:
```bash
npm run setup
```

This will:
- Create all database tables
- Create default users for testing
- Generate sample data

### 6. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 👥 Default User Credentials

After running the setup script, you can login with these accounts:

**Admin Account**
- Email: `admin@medtrack.com`
- Password: `admin123`

**Pharmacist Account**
- Email: `pharmacist@medtrack.com`
- Password: `pharma123`

**Patient Account**
- Email: `patient@medtrack.com`
- Password: `patient123`

## 📁 Project Structure

```
medicine-request-tracker/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── requestController.js # Medicine request operations
│   └── orderController.js   # Order management
├── middleware/
│   └── auth.js              # Authentication & authorization middleware
├── models/
│   ├── User.js              # User model
│   ├── MedicineRequest.js   # Medicine request model
│   ├── Order.js             # Order model
│   └── index.js             # Model associations
├── routes/
│   ├── authRoutes.js        # Authentication routes
│   ├── requestRoutes.js     # Request routes
│   └── orderRoutes.js       # Order routes
├── public/
│   ├── index.html           # Frontend HTML
│   └── app.js               # Frontend JavaScript
├── server.js                # Main server file
├── setup.js                 # Database setup script
├── package.json             # Dependencies
├── .env.example             # Environment template
└── README.md                # Documentation
```

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register    # Register new user
POST   /api/auth/login       # Login user
GET    /api/auth/me          # Get current user
```

### Medicine Requests
```
GET    /api/requests         # Get all requests (filtered by role)
POST   /api/requests         # Create new request (Patient)
GET    /api/requests/:id     # Get single request
PUT    /api/requests/:id/status  # Update request status (Admin/Pharmacist)
DELETE /api/requests/:id     # Delete request
```

### Orders
```
GET    /api/orders           # Get all orders (filtered by role)
POST   /api/orders           # Create order (Admin/Pharmacist)
GET    /api/orders/:id       # Get single order
PUT    /api/orders/:id/status    # Update order status (Admin/Pharmacist)
PUT    /api/orders/:id/payment   # Update payment status (Admin/Pharmacist)
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📊 Database Schema

### Users Table
- id (Primary Key)
- firstName, lastName
- email (Unique)
- password (Hashed)
- role (admin/pharmacist/patient)
- phoneNumber, address
- isActive
- timestamps

### Medicine Requests Table
- id (Primary Key)
- requestNumber (Auto-generated, Unique)
- patientId (Foreign Key → Users)
- medicineName, dosage, quantity
- doctorName, prescriptionImage
- status (pending/reviewed/approved/processing/ready_for_pickup/completed/cancelled/rejected)
- priority (low/medium/high/urgent)
- notes
- reviewedBy, reviewedAt, completedAt
- timestamps

### Orders Table
- id (Primary Key)
- orderNumber (Auto-generated, Unique)
- requestId (Foreign Key → Medicine Requests)
- patientId (Foreign Key → Users)
- pharmacistId (Foreign Key → Users)
- totalAmount
- paymentStatus (pending/paid/refunded)
- paymentMethod (cash/card/insurance/online)
- deliveryMethod (pickup/home_delivery)
- deliveryAddress
- status (pending/preparing/ready/out_for_delivery/delivered/cancelled)
- notes
- fulfilledAt
- timestamps

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Professional Medical Theme**: Clean, trustworthy design aesthetic
- **Real-time Updates**: Dynamic status tracking
- **Role-based UI**: Interface adapts based on user role
- **Intuitive Navigation**: Easy-to-use tabs and modals
- **Visual Status Indicators**: Color-coded badges for quick status identification

## 🔄 Workflow

1. **Patient** creates a medicine request
2. **Pharmacist/Admin** reviews the request
3. Request is approved or rejected
4. **Pharmacist** creates an order from approved request
5. Order is prepared and fulfilled
6. Payment is processed
7. Medicine is delivered or picked up
8. Request and order marked as completed

## 🚀 Development

### Running in Development Mode
```bash
npm run dev
```

This uses nodemon for auto-reloading on file changes.

### Database Reset
To reset the database and reseed with fresh data:
```bash
npm run setup
```

**Warning**: This will delete all existing data!

## 📝 Best Practices Implemented

- **Security**: Password hashing, JWT authentication, role-based authorization
- **Code Organization**: MVC architecture with clear separation of concerns
- **Error Handling**: Comprehensive error handling and validation
- **Database Design**: Normalized schema with proper relationships
- **RESTful API**: Follows REST conventions
- **Input Validation**: Server-side validation for all inputs
- **Clean Code**: Well-commented, readable code

## 🔧 Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists

### Port Already in Use
- Change PORT in `.env` file
- Or kill the process using the port:
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Authentication Errors
- Clear browser localStorage
- Check JWT_SECRET in `.env`
- Verify token expiration settings

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📧 Support

For issues or questions, please create an issue in the repository.

## 🎯 Future Enhancements

- File upload for prescription images
- Email notifications
- SMS alerts for order status
- Advanced search and filtering
- Reporting and analytics
- Multi-language support
- Integration with pharmacy inventory systems
- Mobile app (React Native)

---

**Built with ❤️ using Node.js, Express, Sequelize, and MySQL**
#   O n l i n e - M e d i c i n e - R e q u e s t - F u l f i l m e n t - S y s t e m -  
 