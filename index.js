const User = require('./User');
const MedicineRequest = require('./MedicineRequest');
const Order = require('./Order');

// Define associations
User.hasMany(MedicineRequest, {
  foreignKey: 'patientId',
  as: 'requests'
});

MedicineRequest.belongsTo(User, {
  foreignKey: 'patientId',
  as: 'patient'
});

MedicineRequest.belongsTo(User, {
  foreignKey: 'reviewedBy',
  as: 'reviewer'
});

MedicineRequest.hasOne(Order, {
  foreignKey: 'requestId',
  as: 'order'
});

Order.belongsTo(MedicineRequest, {
  foreignKey: 'requestId',
  as: 'request'
});

Order.belongsTo(User, {
  foreignKey: 'patientId',
  as: 'patient'
});

Order.belongsTo(User, {
  foreignKey: 'pharmacistId',
  as: 'pharmacist'
});

User.hasMany(Order, {
  foreignKey: 'patientId',
  as: 'orders'
});

module.exports = {
  User,
  MedicineRequest,
  Order
};
