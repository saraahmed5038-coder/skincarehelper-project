require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const SkinTest = require('../models/SkinTest');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for Seeding');
  } catch (error) {
    console.error('Connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();
    await SkinTest.deleteMany();

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash('Demo123!', salt);

    const demoUser = await User.create({
      name: 'Demo User',
      email: 'demo@skincare.com',
      password: hashedPassword,
      skinType: 'combination'
    });

    await SkinTest.create({
      userId: demoUser._id,
      answers: [
        { question: 'How does your skin feel 2 hours after washing it?', answer: 'Oily on T-zone' },
        { question: 'How often do you experience breakouts?', answer: 'Sometimes' }
      ],
      skinType: 'combination',
      skinConcerns: ['Acne', 'Pores'],
      healthScore: 85
    });

    const products = [
      { name: 'Gentle Foaming Cleanser', brand: 'CeraVe', category: 'Cleanser', price: 15, suitableFor: ['normal', 'combination', 'oily'], ingredients: ['Ceramides', 'Niacinamide'], barcode: '123456789012' },
      { name: 'Hydrating Cleanser', brand: 'La Roche-Posay', category: 'Cleanser', price: 16, suitableFor: ['dry', 'sensitive', 'normal'], ingredients: ['Glycerin'], barcode: '123456789013' },
      { name: 'Salicylic Acid Cleanser', brand: 'The Inkey List', category: 'Cleanser', price: 10, suitableFor: ['oily', 'combination'], ingredients: ['Salicylic Acid'], barcode: '123456789014' },
      { name: 'Niacinamide 10% + Zinc 1%', brand: 'The Ordinary', category: 'Serum', price: 6, suitableFor: ['oily', 'combination', 'normal'], ingredients: ['Niacinamide', 'Zinc PCA'], barcode: '123456789015' },
      { name: 'Hyaluronic Acid 2% + B5', brand: 'The Ordinary', category: 'Serum', price: 7, suitableFor: ['dry', 'normal', 'combination'], ingredients: ['Hyaluronic Acid', 'Vitamin B5'], barcode: '123456789016' },
      { name: 'Vitamin C Serum', brand: 'Mad Hippie', category: 'Serum', price: 34, suitableFor: ['normal', 'dry', 'combination'], ingredients: ['Vitamin C', 'Vitamin E'], isEcoFriendly: true, barcode: '123456789017' },
      { name: 'Daily Moisturizing Lotion', brand: 'Aveeno', category: 'Moisturizer', price: 12, suitableFor: ['dry', 'sensitive'], ingredients: ['Oat Extract'], barcode: '123456789018' },
      { name: 'Oil-Free Moisture', brand: 'Neutrogena', category: 'Moisturizer', price: 14, suitableFor: ['oily', 'combination'], ingredients: ['Glycerin'], barcode: '123456789019' },
      { name: 'Rich Cream', brand: 'Augustinus Bader', category: 'Moisturizer', price: 280, suitableFor: ['dry', 'normal'], ingredients: ['TFC8'], barcode: '123456789020' },
      { name: 'Anthelios Melt-in Milk Sunscreen SPF 60', brand: 'La Roche-Posay', category: 'Sunscreen', price: 36, suitableFor: ['normal', 'dry', 'combination'], ingredients: ['Avobenzone'], barcode: '123456789021' },
      { name: 'Unseen Sunscreen SPF 40', brand: 'Supergoop!', category: 'Sunscreen', price: 36, suitableFor: ['oily', 'combination', 'normal'], ingredients: ['Isododecane'], barcode: '123456789022' },
      { name: 'Centella Asiatica Serum', brand: 'Purito', category: 'Serum', price: 19, suitableFor: ['sensitive', 'dry'], ingredients: ['Centella Asiatica'], isEcoFriendly: true, barcode: '123456789023' },
      { name: 'Retinol 0.2% in Squalane', brand: 'The Ordinary', category: 'Treatment', price: 8, suitableFor: ['normal', 'dry', 'combination', 'oily'], ingredients: ['Retinol', 'Squalane'], barcode: '123456789024' },
      { name: 'AHA 30% + BHA 2% Peeling Solution', brand: 'The Ordinary', category: 'Treatment', price: 9, suitableFor: ['normal', 'combination', 'oily'], ingredients: ['Glycolic Acid', 'Salicylic Acid'], barcode: '123456789025' },
      { name: 'BHA Liquid Exfoliant', brand: 'Paula’s Choice', category: 'Exfoliant', price: 32, suitableFor: ['oily', 'combination', 'normal'], ingredients: ['Salicylic Acid', 'Green Tea'], barcode: '123456789026' },
      { name: 'Soothing Barrier Cream', brand: 'KraveBeauty', category: 'Moisturizer', price: 28, suitableFor: ['sensitive', 'dry', 'combination'], ingredients: ['Ceramides', 'Squalane'], isEcoFriendly: true, barcode: '123456789027' },
      { name: 'Water Gel Face Moisturizer', brand: 'Neutrogena', category: 'Moisturizer', price: 20, suitableFor: ['oily', 'combination'], ingredients: ['Hyaluronic Acid'], barcode: '123456789028' },
      { name: 'Snail Mucin 96% Power Repairing Essence', brand: 'COSRX', category: 'Essence', price: 25, suitableFor: ['dry', 'normal', 'combination', 'sensitive'], ingredients: ['Snail Secretion Filtrate'], barcode: '123456789029' },
      { name: 'Green Tea Seed Intensive Hydrating Cream', brand: 'Innisfree', category: 'Moisturizer', price: 24, suitableFor: ['dry', 'normal'], ingredients: ['Green Tea Extract'], barcode: '123456789030' },
      { name: 'Rosewater Facial Toner', brand: 'Mario Badescu', category: 'Toner', price: 14, suitableFor: ['normal', 'combination', 'dry'], ingredients: ['Rose Extract', 'Aloe Vera'], barcode: '123456789031' }
    ];

    await Product.insertMany(products);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
