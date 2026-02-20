require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

console.log(`🔑 API Key Loaded: ${API_KEY ? 'YES' : 'NO'}`);
console.log(`🔑 API Key Value: ${API_KEY ? API_KEY.substring(0, 5) + '***' : 'MISSING'}`);

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', apiKeyLoaded: !!API_KEY });
});

// Weather endpoint
app.get('/api/weather/:city', async (req, res) => {
    try {
        const { city } = req.params;

        console.log(`\n📍 Weather Request: ${city}`);

        if (!city || city.trim() === '') {
            return res.status(400).json({ error: 'City name is required' });
        }

        if (!API_KEY) {
            console.error('❌ API Key is missing!');
            return res.status(500).json({ error: 'API key not configured on server' });
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        console.log(`🌐 Calling OpenWeatherMap API...`);

        const response = await axios.get(url);

        console.log(`✅ Success: ${response.data.name}, ${response.data.sys.country}`);
        res.json(response.data);

    } catch (error) {
        console.error(`❌ Error Details:`, error.response?.status, error.response?.data?.message || error.message);
        
        if (error.response?.status === 404) {
            return res.status(404).json({ error: 'City not found' });
        }
        if (error.response?.status === 401) {
            return res.status(401).json({ error: 'Invalid API Key' });
        }
        
        res.status(500).json({ error: error.response?.data?.message || 'Failed to fetch weather data' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
    console.log(`\n🌦️ Weather App Backend running on http://localhost:${PORT}`);
    console.log(`✅ Ready to receive requests...\n`);
});
