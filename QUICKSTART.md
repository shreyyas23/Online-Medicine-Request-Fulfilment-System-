# Quick Start Guide - MedTrack

Follow these steps to get the application running in minutes!

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js installed (v14 or higher) - Run `node --version` to check
- ✅ MySQL installed and running - Run `mysql --version` to check
- ✅ npm installed - Run `npm --version` to check

## Step-by-Step Setup

### 1. Extract Files
Extract all project files to your desired location.

### 2. Install Dependencies
Open terminal in the project folder and run:
```bash
npm install
```

### 3. Create MySQL Database
Open MySQL and create the database:
```bash
mysql -u root -p
```
Then run:
```sql
CREATE DATABASE medicine_tracker;
exit;
```

### 4. Configure Environment
Rename `.env.example` to `.env` and update with your details:
```bash
# On Windows
copy .env.example .env

# On Mac/Linux
cp .env.example .env
```

Edit `.env` file:
- Change `DB_PASSWORD` to your MySQL password
- Keep other settings as default for local development

### 5. Setup Database & Seed Data
Run the setup script:
```bash
npm run setup
```

This will:
- Create all tables
- Add sample users
- Add sample data

### 6. Start the Server
```bash
npm run dev
```

You should see:
```
✅ Database connection established successfully.
✅ Database models synchronized
🚀 Server running on port 3000
📱 Frontend: http://localhost:3000
🔌 API: http://localhost:3000/api
```

### 7. Open the Application
Open your browser and go to:
```
http://localhost:3000
```

### 8. Login with Test Accounts

**Test as Patient:**
- Email: `patient@medtrack.com`
- Password: `patient123`

**Test as Pharmacist:**
- Email: `pharmacist@medtrack.com`
- Password: `pharma123`

**Test as Admin:**
- Email: `admin@medtrack.com`
- Password: `admin123`

## What to Try

### As Patient:
1. Click "New Medicine Request"
2. Fill in the form (e.g., Medicine: "Aspirin 100mg", Dosage: "100mg", Quantity: 30)
3. Submit and view your request
4. Check the dashboard statistics

### As Pharmacist:
1. View all pending requests
2. Update request status to "Approved"
3. Create an order from the approved request
4. Update order status to "Ready"
5. Update payment status to "Paid"

### As Admin:
1. Access all features
2. Manage all requests and orders
3. View complete system overview

## Quick Troubleshooting

### "Cannot connect to database"
- Make sure MySQL is running
- Check your database password in `.env`
- Verify the database `medicine_tracker` exists

### "Port 3000 is already in use"
- Change the PORT in `.env` to 3001 or another available port
- Or stop the process using port 3000

### "Module not found"
- Delete `node_modules` folder
- Run `npm install` again

### Login fails
- Run `npm run setup` again to reset database
- Make sure you're using the correct credentials

## Need Help?

- Check `README.md` for detailed documentation
- Check `docs/API.md` for API documentation
- Review error messages in the terminal
- Ensure all prerequisites are installed

## Next Steps

After testing:
1. Change default passwords
2. Update JWT_SECRET in `.env`
3. Review and customize the code
4. Add your own features
5. Deploy to production

---

**Happy Coding! 🚀**
