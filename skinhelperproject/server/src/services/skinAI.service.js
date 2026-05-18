const Product = require('../models/Product');

async function getRecommendations(input) {
  const { skinType, budget, weather, skinConcerns } = input;
  
  let explanation = `Based on your ${skinType} skin`;
  if (weather && weather.temp) {
    explanation += ` and the current ${weather.temp > 25 ? 'hot' : 'mild/cold'} weather, `;
  } else {
    explanation += `, `;
  }

  // Rule engine logic
  let query = { suitableFor: { $in: [skinType] } };
  if (budget && budget.amount > 0) {
    query.price = { $lte: budget.amount };
  }

  const recommendedProducts = await Product.find(query).limit(5);

  let steps = [];
  
  // Basic routines
  if (skinType === 'oily') {
    steps = [
      { step: 'Cleanse', type: 'salicylic acid cleanser' },
      { step: 'Moisturize', type: 'oil-free moisturizer' },
    ];
    if (weather && weather.humidity > 60) explanation += "we recommend mattifying and oil-free products. ";
  } else if (skinType === 'dry') {
    steps = [
      { step: 'Cleanse', type: 'gentle cleanser' },
      { step: 'Treat', type: 'hyaluronic acid serum' },
      { step: 'Moisturize', type: 'heavy cream moisturizer' }
    ];
    if (weather && weather.temp < 15) explanation += "we recommend heavy creams to repair your skin barrier. ";
  } else if (skinType === 'combination') {
    steps = [
      { step: 'Cleanse', type: 'balanced cleanser' },
      { step: 'Treat', type: 'niacinamide serum' },
      { step: 'Moisturize', type: 'balanced moisturizer' }
    ];
  } else if (skinType === 'sensitive') {
    steps = [
      { step: 'Cleanse', type: 'fragrance-free cleanser' },
      { step: 'Treat', type: 'centella asiatica serum' },
      { step: 'Moisturize', type: 'soothing moisturizer' }
    ];
  } else {
    steps = [
      { step: 'Cleanse', type: 'gentle cleanser' },
      { step: 'Moisturize', type: 'daily moisturizer' }
    ];
  }

  if (weather && weather.uvIndex > 6) {
    steps.push({ step: 'Protect', type: 'SPF 30+ sunscreen (mandatory)' });
    explanation += "High UV detected, sunscreen is mandatory!";
  } else {
    steps.push({ step: 'Protect', type: 'SPF 30+ sunscreen' });
  }

  return {
    routine: steps,
    products: recommendedProducts,
    explanation: explanation.trim()
  };
}

module.exports = { getRecommendations };
