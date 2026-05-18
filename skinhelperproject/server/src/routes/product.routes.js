const express = require('express');
const router = express.Router();
const { getProducts, getProductById, getProductByBarcode, addReview, updateReview, deleteReview } = require('../controllers/product.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.get('/scan/:barcode', getProductByBarcode);

router.post('/:id/review', protect, addReview);
router.put('/:id/review', protect, updateReview);
router.delete('/:id/review', protect, deleteReview);

module.exports = router;
