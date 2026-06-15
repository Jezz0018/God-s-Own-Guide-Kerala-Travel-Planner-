const axios = require('axios');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getWeather = async (req, res) => {
  const { destinationId } = req.params;
  const { lat, lon } = req.query;

  try {
    // Check cache
    const cachedWeather = await prisma.weatherCache.findUnique({
      where: { destinationId: parseInt(destinationId) }
    });

    // If cache is fresh (less than 3 hours old)
    if (cachedWeather && (new Date() - new Date(cachedWeather.lastUpdated)) < 1000 * 60 * 60 * 3) {
      return res.json(JSON.parse(cachedWeather.weatherJson));
    }

    // Fetch from API
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey || apiKey === 'your_openweather_api_key') {
      return res.status(200).json({ message: "Mock weather: Sunny, 25°C. (Add API key for real data)" });
    }

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const weatherData = response.data;

    // Update cache
    await prisma.weatherCache.upsert({
      where: { destinationId: parseInt(destinationId) },
      update: {
        weatherJson: JSON.stringify(weatherData),
        lastUpdated: new Date()
      },
      create: {
        destinationId: parseInt(destinationId),
        weatherJson: JSON.stringify(weatherData)
      }
    });

    res.json(weatherData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching weather' });
  }
};

module.exports = { getWeather };
