const axios = require('axios');

async function getWeather(lat, lon) {
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    
    const response = await axios.get(url);
    const data = response.data;
    
    // Mock UV index since it's a separate API endpoint usually, 
    // or we can fetch it if needed. Let's just mock it for simplicity here
    // as free tier might not include OneCall or separate UV easily without another request.
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const description = data.weather[0].description;
    const uvIndex = Math.floor(Math.random() * 10); // Mock UV for MVP

    let tip = "Enjoy your day!";
    if (uvIndex > 6) tip = "High UV index! Ensure you apply SPF 30+ sunscreen.";
    else if (temp < 15) tip = "Cold weather! Use a barrier-repair cream.";
    else if (temp > 30) tip = "Hot weather! Opt for lightweight, non-comedogenic products.";

    return {
      temp,
      humidity,
      description,
      uvIndex,
      tip
    };
  } catch (error) {
    console.error('Weather API error:', error.message);
    // Fallback data
    return {
      temp: 20,
      humidity: 50,
      description: "clear sky",
      uvIndex: 4,
      tip: "Apply daily sunscreen."
    };
  }
}

module.exports = { getWeather };
