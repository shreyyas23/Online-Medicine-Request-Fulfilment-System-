const express = require('express');
const router = express.Router();
const {
  createRequest,
  getRequests,
  getRequest,
  updateRequestStatus,
  deleteRequest
} = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, getRequests)
  .post(protect, authorize('patient'), createRequest);

router.route('/:id')
  .get(protect, getRequest)
  .delete(protect, deleteRequest);

router.put('/:id/status', protect, authorize('admin', 'pharmacist'), updateRequestStatus);

module.exports = router;
