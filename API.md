# MedTrack API Documentation

Base URL: `http://localhost:3000/api`

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "role": "patient",
  "phoneNumber": "+1234567890",
  "address": "123 Main Street"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "role": "patient",
      "phoneNumber": "+1234567890",
      "address": "123 Main Street",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Login
**POST** `/auth/login`

Login to existing account.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "role": "patient"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Get Current User
**GET** `/auth/me`

Get authenticated user's information.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "role": "patient"
  }
}
```

---

## Medicine Request Endpoints

### Create Medicine Request
**POST** `/requests`

Create a new medicine request (Patient only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "medicineName": "Amoxicillin 500mg",
  "dosage": "500mg",
  "quantity": 21,
  "doctorName": "Dr. Smith",
  "priority": "medium",
  "notes": "Take one capsule three times daily"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Medicine request created successfully",
  "data": {
    "id": 1,
    "requestNumber": "MRQ-20240115-0001",
    "patientId": 1,
    "medicineName": "Amoxicillin 500mg",
    "dosage": "500mg",
    "quantity": 21,
    "doctorName": "Dr. Smith",
    "status": "pending",
    "priority": "medium",
    "notes": "Take one capsule three times daily",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Get All Requests
**GET** `/requests`

Get medicine requests (filtered by user role).

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (pending, approved, etc.)
- `priority` (optional): Filter by priority (low, medium, high, urgent)
- `search` (optional): Search by medicine name or request number

**Example:**
```
GET /requests?status=pending&priority=high
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "requestNumber": "MRQ-20240115-0001",
      "patientId": 1,
      "medicineName": "Amoxicillin 500mg",
      "dosage": "500mg",
      "quantity": 21,
      "status": "pending",
      "priority": "medium",
      "patient": {
        "id": 1,
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### Get Single Request
**GET** `/requests/:id`

Get details of a specific medicine request.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "requestNumber": "MRQ-20240115-0001",
    "medicineName": "Amoxicillin 500mg",
    "dosage": "500mg",
    "quantity": 21,
    "status": "approved",
    "patient": {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe"
    },
    "reviewer": {
      "id": 2,
      "firstName": "Jane",
      "lastName": "Pharmacist"
    }
  }
}
```

---

### Update Request Status
**PUT** `/requests/:id/status`

Update the status of a medicine request (Admin/Pharmacist only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "approved",
  "notes": "Prescription verified and approved"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Request status updated successfully",
  "data": {
    "id": 1,
    "requestNumber": "MRQ-20240115-0001",
    "status": "approved",
    "reviewedBy": 2,
    "reviewedAt": "2024-01-15T11:00:00.000Z"
  }
}
```

---

### Delete Request
**DELETE** `/requests/:id`

Delete a medicine request.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Medicine request deleted successfully"
}
```

**Notes:**
- Patients can only delete their own pending requests
- Admins can delete any request

---

## Order Endpoints

### Create Order
**POST** `/orders`

Create an order from an approved medicine request (Admin/Pharmacist only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "requestId": 1,
  "totalAmount": 45.99,
  "deliveryMethod": "pickup",
  "deliveryAddress": "",
  "notes": "Patient will pick up tomorrow"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": 1,
    "orderNumber": "ORD-20240115-0001",
    "requestId": 1,
    "patientId": 1,
    "pharmacistId": 2,
    "totalAmount": 45.99,
    "paymentStatus": "pending",
    "deliveryMethod": "pickup",
    "status": "pending",
    "createdAt": "2024-01-15T11:30:00.000Z"
  }
}
```

---

### Get All Orders
**GET** `/orders`

Get orders (filtered by user role).

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by order status
- `paymentStatus` (optional): Filter by payment status
- `search` (optional): Search by order number

**Response (200):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "orderNumber": "ORD-20240115-0001",
      "totalAmount": 45.99,
      "paymentStatus": "pending",
      "status": "preparing",
      "request": {
        "medicineName": "Amoxicillin 500mg",
        "quantity": 21
      },
      "patient": {
        "firstName": "John",
        "lastName": "Doe"
      }
    }
  ]
}
```

---

### Get Single Order
**GET** `/orders/:id`

Get details of a specific order.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "orderNumber": "ORD-20240115-0001",
    "totalAmount": 45.99,
    "paymentStatus": "paid",
    "paymentMethod": "card",
    "deliveryMethod": "pickup",
    "status": "ready",
    "request": {
      "medicineName": "Amoxicillin 500mg",
      "dosage": "500mg",
      "quantity": 21
    }
  }
}
```

---

### Update Order Status
**PUT** `/orders/:id/status`

Update the status of an order (Admin/Pharmacist only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "ready",
  "notes": "Order is ready for pickup"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "data": {
    "id": 1,
    "orderNumber": "ORD-20240115-0001",
    "status": "ready",
    "updatedAt": "2024-01-15T14:00:00.000Z"
  }
}
```

---

### Update Payment Status
**PUT** `/orders/:id/payment`

Update the payment status of an order (Admin/Pharmacist only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "paymentStatus": "paid",
  "paymentMethod": "card"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Payment status updated successfully",
  "data": {
    "id": 1,
    "orderNumber": "ORD-20240115-0001",
    "paymentStatus": "paid",
    "paymentMethod": "card"
  }
}
```

---

## Status Values

### Request Status
- `pending` - Initial state
- `reviewed` - Under review
- `approved` - Approved for order creation
- `processing` - Order created and processing
- `ready_for_pickup` - Ready to be picked up
- `completed` - Fulfilled and completed
- `cancelled` - Cancelled by patient or admin
- `rejected` - Rejected by pharmacist/admin

### Priority Levels
- `low` - Low priority
- `medium` - Medium priority (default)
- `high` - High priority
- `urgent` - Urgent/emergency

### Order Status
- `pending` - Order created, awaiting processing
- `preparing` - Being prepared
- `ready` - Ready for pickup/delivery
- `out_for_delivery` - Out for delivery
- `delivered` - Successfully delivered
- `cancelled` - Order cancelled

### Payment Status
- `pending` - Payment pending
- `paid` - Payment completed
- `refunded` - Payment refunded

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized, token failed"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role 'patient' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Error details (development only)"
}
```

---

## Rate Limiting

Currently, there are no rate limits implemented. In production, consider implementing rate limiting to prevent abuse.

## CORS

CORS is enabled for all origins in development. Configure `CLIENT_URL` in `.env` for production.

## Security Notes

1. Always use HTTPS in production
2. Keep JWT_SECRET secure and never commit it
3. Implement rate limiting
4. Use strong passwords
5. Regularly update dependencies
6. Implement request validation
7. Use prepared statements (Sequelize handles this)
8. Implement proper error logging

---

For more information, see the main README.md file.
