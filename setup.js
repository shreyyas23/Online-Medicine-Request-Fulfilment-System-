const { sequelize, testConnection } = require('./config/database');
const { User, MedicineRequest, Order } = require('./models');
require('dotenv').config();

const setupDatabase = async () => {
  try {
    console.log('🔧 Starting database setup...\n');

    // Test connection
    const connected = await testConnection();
    if (!connected) {
      console.error('Cannot connect to database. Please check your configuration.');
      process.exit(1);
    }

    // Sync database (force: true will drop existing tables)
    console.log('📊 Synchronizing database models...');
    await sequelize.sync({ force: true });
    console.log('✅ Database synchronized\n');

    // Create default admin user
    console.log('👤 Creating default users...');
    
    const admin = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@medtrack.com',
      password: 'admin123',
      role: 'admin',
      phoneNumber: '+1234567890',
      address: '123 Admin Street'
    });
    console.log('✅ Admin user created: admin@medtrack.com / admin123');

    const pharmacist = await User.create({
      firstName: 'John',
      lastName: 'Pharmacist',
      email: 'pharmacist@medtrack.com',
      password: 'pharma123',
      role: 'pharmacist',
      phoneNumber: '+1234567891',
      address: '456 Pharmacy Ave'
    });
    console.log('✅ Pharmacist user created: pharmacist@medtrack.com / pharma123');

    const patient = await User.create({
      firstName: 'Jane',
      lastName: 'Patient',
      email: 'patient@medtrack.com',
      password: 'patient123',
      role: 'patient',
      phoneNumber: '+1234567892',
      address: '789 Patient Road'
    });
    console.log('✅ Patient user created: patient@medtrack.com / patient123\n');

    // Create sample medicine request
    console.log('💊 Creating sample data...');
    
    const request1 = await MedicineRequest.create({
      patientId: patient.id,
      medicineName: 'Amoxicillin 500mg',
      dosage: '500mg',
      quantity: 21,
      doctorName: 'Dr. Smith',
      priority: 'medium',
      notes: 'Take one capsule three times daily for 7 days'
    });
    console.log('✅ Sample medicine request created');

    const request2 = await MedicineRequest.create({
      patientId: patient.id,
      medicineName: 'Lisinopril 10mg',
      dosage: '10mg',
      quantity: 30,
      doctorName: 'Dr. Johnson',
      priority: 'high',
      status: 'approved',
      notes: 'For blood pressure management'
    });
    console.log('✅ Sample approved request created');

    // Create sample order
    const order1 = await Order.create({
      requestId: request2.id,
      patientId: patient.id,
      pharmacistId: pharmacist.id,
      totalAmount: 45.99,
      deliveryMethod: 'pickup',
      paymentStatus: 'paid',
      paymentMethod: 'card',
      status: 'ready'
    });
    console.log('✅ Sample order created\n');

    console.log('🎉 Database setup completed successfully!\n');
    console.log('📝 Default Login Credentials:');
    console.log('   Admin: admin@medtrack.com / admin123');
    console.log('   Pharmacist: pharmacist@medtrack.com / pharma123');
    console.log('   Patient: patient@medtrack.com / patient123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  }
};

setupDatabase();
