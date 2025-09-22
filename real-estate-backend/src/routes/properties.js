const express = require('express');



const {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
  deletePropertyImage,
  getPropertiesNear,
  getMyProperties
} = require('../controllers/propertyController');

const { protect, authorize, optionalAuth } = require('../middleware/auth');
const { uploadMultiple, handleUploadError } = require('../middleware/upload');
const {
  validatePropertyCreation,
  validateObjectId,
  validatePropertyQuery
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', validatePropertyQuery, getProperties);
router.get('/near/:longitude/:latitude', getPropertiesNear);
router.get('/:id', validateObjectId(), optionalAuth, getProperty);

// Protected routes
router.use(protect);

// Routes for all authenticated users
router.get('/user/my-properties', getMyProperties);

// Routes for agents and admins only
router.post(
  '/',
  authorize('agent', 'admin'),
  uploadMultiple,
  handleUploadError,
  validatePropertyCreation,
  createProperty
);

router.put(
  '/:id',
  validateObjectId(),
  uploadMultiple,
  handleUploadError,
  updateProperty
);

router.delete('/:id', validateObjectId(), deleteProperty);
router.delete('/:id/images/:imageId', 
  validateObjectId(),
  validateObjectId('imageId'),
  deletePropertyImage
);

module.exports = router;