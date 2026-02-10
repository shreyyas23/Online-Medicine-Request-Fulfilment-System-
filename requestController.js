const { MedicineRequest, User, Order } = require('../models');
const { Op } = require('sequelize');

// @desc    Create a new medicine request
// @route   POST /api/requests
// @access  Private (Patient)
const createRequest = async (req, res) => {
  try {
    const { medicineName, dosage, quantity, doctorName, prescriptionImage, priority, notes } = req.body;

    const request = await MedicineRequest.create({
      patientId: req.user.id,
      medicineName,
      dosage,
      quantity,
      doctorName,
      prescriptionImage,
      priority: priority || 'medium',
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Medicine request created successfully',
      data: request
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating medicine request',
      error: error.message
    });
  }
};

// @desc    Get all medicine requests (with filters)
// @route   GET /api/requests
// @access  Private (Admin, Pharmacist see all; Patient sees own)
const getRequests = async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    
    let whereClause = {};

    // Patients can only see their own requests
    if (req.user.role === 'patient') {
      whereClause.patientId = req.user.id;
    }

    // Filter by status
    if (status) {
      whereClause.status = status;
    }

    // Filter by priority
    if (priority) {
      whereClause.priority = priority;
    }

    // Search by medicine name or request number
    if (search) {
      whereClause[Op.or] = [
        { medicineName: { [Op.like]: `%${search}%` } },
        { requestNumber: { [Op.like]: `%${search}%` } }
      ];
    }

    const requests = await MedicineRequest.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'patient',
          attributes: ['id', 'firstName', 'lastName', 'email', 'phoneNumber']
        },
        {
          model: User,
          as: 'reviewer',
          attributes: ['id', 'firstName', 'lastName', 'role']
        },
        {
          model: Order,
          as: 'order'
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching medicine requests',
      error: error.message
    });
  }
};

// @desc    Get single medicine request
// @route   GET /api/requests/:id
// @access  Private
const getRequest = async (req, res) => {
  try {
    const request = await MedicineRequest.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'patient',
          attributes: ['id', 'firstName', 'lastName', 'email', 'phoneNumber', 'address']
        },
        {
          model: User,
          as: 'reviewer',
          attributes: ['id', 'firstName', 'lastName', 'role']
        },
        {
          model: Order,
          as: 'order'
        }
      ]
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Medicine request not found'
      });
    }

    // Patients can only view their own requests
    if (req.user.role === 'patient' && request.patientId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this request'
      });
    }

    res.status(200).json({
      success: true,
      data: request
    });
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching medicine request',
      error: error.message
    });
  }
};

// @desc    Update request status
// @route   PUT /api/requests/:id/status
// @access  Private (Admin, Pharmacist)
const updateRequestStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const request = await MedicineRequest.findByPk(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Medicine request not found'
      });
    }

    // Update request
    request.status = status;
    if (notes) request.notes = notes;
    request.reviewedBy = req.user.id;
    request.reviewedAt = new Date();

    if (status === 'completed') {
      request.completedAt = new Date();
    }

    await request.save();

    const updatedRequest = await MedicineRequest.findByPk(request.id, {
      include: [
        { model: User, as: 'patient', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: User, as: 'reviewer', attributes: ['id', 'firstName', 'lastName', 'role'] }
      ]
    });

    res.status(200).json({
      success: true,
      message: 'Request status updated successfully',
      data: updatedRequest
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating request status',
      error: error.message
    });
  }
};

// @desc    Delete medicine request
// @route   DELETE /api/requests/:id
// @access  Private (Patient - own requests, Admin)
const deleteRequest = async (req, res) => {
  try {
    const request = await MedicineRequest.findByPk(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Medicine request not found'
      });
    }

    // Patients can only delete their own pending requests
    if (req.user.role === 'patient') {
      if (request.patientId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to delete this request'
        });
      }
      if (request.status !== 'pending') {
        return res.status(400).json({
          success: false,
          message: 'Can only delete pending requests'
        });
      }
    }

    await request.destroy();

    res.status(200).json({
      success: true,
      message: 'Medicine request deleted successfully'
    });
  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting medicine request',
      error: error.message
    });
  }
};

module.exports = {
  createRequest,
  getRequests,
  getRequest,
  updateRequestStatus,
  deleteRequest
};
