const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const { skinType, category, isEcoFriendly, maxPrice } = req.query;
    
    let query = {};
    if (skinType) query.suitableFor = { $in: [skinType] };
    if (category) query.category = category;
    if (isEcoFriendly === 'true') query.isEcoFriendly = true;
    if (maxPrice) query.price = { $lte: Number(maxPrice) };

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductByBarcode = async (req, res) => {
  try {
    const product = await Product.findOne({ barcode: req.params.barcode });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addReview = async (req, res) => {
  try {
    const { comment, rating } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: 'Product not found' });

    const review = {
      userId: req.user._id,
      comment,
      rating: Number(rating)
    };

    product.reviews.push(review);
    
    const numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

    await product.save();
    res.status(201).json({ message: 'Review added' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const { comment, rating } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: 'Product not found' });

    const review = product.reviews.id(req.body.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to update this review' });
    }

    review.comment = comment || review.comment;
    if (rating) review.rating = Number(rating);

    const numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

    await product.save();
    res.json({ message: 'Review updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: 'Product not found' });

    const review = product.reviews.id(req.body.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to delete this review' });
    }

    product.reviews.pull(req.body.reviewId);

    const numReviews = product.reviews.length;
    product.rating = numReviews > 0 ? product.reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews : 0;

    await product.save();
    res.json({ message: 'Review removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
