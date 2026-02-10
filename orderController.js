const { Order, MedicineRequest, User } = require('../models');
const { Op } = require('sequelize');

// @desc    Create an order from medicine request
// @route   POST /api/orders
// @access  Private (Pharmacist, Admin)
const createOrder = async (req, res) => {
  try {
    const { requestId, totalAmount, deliveryMethod, deliveryAddress, notes } = req.body;

    // Check if request exists
    const request = await MedicineRequest.findByPk(requestId);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Medicine request not found'
      });
    }

    // Check if order already exists for this request
    const existingOrder = await Order.findOne({ where: { requestId } });

    if (existingOrder) {
      return res.status(400).json({
        success: false,
        message: 'Order already exists for this request'
      });
    }

    // Create order
    const order = await Order.create({
      requestId,
      patientId: request.patientId,
      pharmacistId: req.user.id,
      totalAmount,
      deliveryMethod: deliveryMethod || 'pickup',
      deliveryAddress,
      notes
    });

    // Update request status
    request.status = 'processing';
    await request.save();

    const createdOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: MedicineRequest,
          as: 'request',
          include: [{ model: User, as: 'patient', attributes: ['id', 'firstName', 'lastName', 'email'] }]
        },
        { model: User, as: 'pharmacist', attributes: ['id', 'firstName', 'lastName'] }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: createdOrder
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const { status, paymentStatus, search } = req.query;
    
    let whereClause = {};

    // Patients can only see their own orders
    if (req.user.role === 'patient') {
      whereClause.patientId = req.user.id;
    }

    // Filter by status
    if (status) {
      whereClause.status = status;
    }

    // Filter by payment status
    if (paymentStatus) {
      whereClause.paymentStatus = paymentStatus;
    }

    // Search by order number
    if (search) {
      whereClause.orderNumber = { [Op.like]: `%${search}%` };
    }

    const orders = await Order.findAll({
      where: whereClause,
      include: [
        {
          model: MedicineRequest,
          as: 'request'
        },
        {
          model: User,
          as: 'patient',
          attributes: ['id', 'firstName', 'lastName', 'email', 'phoneNumber']
        },
        {
          model: User,
          as: 'pharmacist',
          attributes: ['id', 'firstName', 'lastName']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        {
          model: MedicineRequest,
          as: 'request'
        },
        {
          model: User,
          as: 'patient',
          attributes: ['id', 'firstName', 'lastName', 'email', 'phoneNumber', 'address']
        },
        {
          model: User,
          as: 'pharmacist',
          attributes: ['id', 'firstName', 'lastName']
        }
      ]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Patients can only view their own orders
    if (req.user.role === 'patient' && order.patientId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message
    });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private (Pharmacist, Admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const order = await Order.findByPk(req.params.id, {
      include: [{ model: MedicineRequest, as: 'request' }]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Update order
    order.status = status;
    if (notes) order.notes = notes;

    if (status === 'delivered') {
      order.fulfilledAt = new Date();
      // Update associated request
      if (order.request) {
        order.request.status = 'completed';
        order.request.completedAt = new Date();
        await order.request.save();
      }
    }

    if (status === 'ready') {
      // Update associated request
      if (order.request) {
        order.request.status = 'ready_for_pickup';
        await order.request.save();
      }
    }

    await order.save();

    const updatedOrder = await Order.findByPk(order.id, {
      include: [
        { model: MedicineRequest, as: 'request' },
        { model: User, as: 'patient', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: User, as: 'pharmacist', attributes: ['id', 'firstName', 'lastName'] }
      ]
    });

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: updatedOrder
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
      error: error.message
    });
  }
};

// @desc    Update payment status
// @route   PUT /api/orders/:id/payment
// @access  Private (Pharmacist, Admin)
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus, paymentMethod } = req.body;

    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.paymentStatus = paymentStatus;
    if (paymentMethod) order.paymentMethod = paymentMethod;

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Payment status updated successfully',
      data: order
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating payment status',
      error: error.message
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
  updatePaymentStatus
};
