# 🌦️ Weather App

A modern weather application built with HTML, CSS, and JavaScript, featuring a secure Node.js backend to protect API keys.

## Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature, description, humidity, wind speed, pressure, and visibility
- ✨ Beautiful, responsive UI with animations
- 🔐 Secure backend API (API key hidden from client)
- 🎨 Modern gradient design with smooth interactions
- 📱 Mobile-friendly interface

## Project Structure

```
weather_app/
├── index.html              # Frontend HTML
├── script.js               # Frontend JavaScript
├── style.css               # Frontend styles
└── backend/                # Backend API
    ├── server.js           # Express server
    ├── package.json        # Dependencies
    ├── .env                # Environment variables (DO NOT commit)
    └── .gitignore          # Git ignore rules
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Git

### Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (already included):
```
OPENWEATHER_API_KEY=your_api_key_here
PORT=5000
```

4. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open `index.html` in your browser or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx http-server
```

Visit `http://localhost:8000` in your browser.

## API Endpoints

### Get Weather Data
```
GET /api/weather/:city
```

**Example:**
```bash
curl http://localhost:5000/api/weather/London
```

**Response:**
```json
{
  "name": "London",
  "sys": {"country": "GB"},
  "main": {"temp": 15, "humidity": 72, "pressure": 1013},
  "weather": [{"description": "cloudy"}],
  "wind": {"speed": 5.5},
  "visibility": 10000
}
```

## Deployment

### Deploy Backend to Heroku

1. Create a Heroku account at https://www.heroku.com

2. Install Heroku CLI

3. Login to Heroku:
```bash
heroku login
```

4. Create a new Heroku app:
```bash
heroku create your-app-name
```

5. Set environment variable:
```bash
heroku config:set OPENWEATHER_API_KEY=your_api_key_here
```

6. Deploy:
```bash
git push heroku main
```

### Deploy Frontend to GitHub Pages

1. Create a GitHub repository

2. Push your code:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

3. Enable GitHub Pages in repository settings

4. Update `BACKEND_URL` in `script.js` to your deployed backend URL:
```javascript
const BACKEND_URL = "https://your-heroku-app.herokuapp.com/api";
```

## GitHub Setup

1. **Initialize Git:**
```bash
git init
```

2. **Create `.gitignore` file:**
```
node_modules/
.env
.DS_Store
*.log
backend/.env
```

3. **Add remote repository:**
```bash
git remote add origin https://github.com/your-username/weather-app.git
```

4. **Commit and push:**
```bash
git add .
git commit -m "Initial weather app setup"
git branch -M main
git push -u origin main
```

## Environment Variables

Create a `.env` file in the `backend` folder:
```
OPENWEATHER_API_KEY=your_api_key_from_openweathermap
PORT=5000
```

**Never commit `.env` to GitHub!** It's already in `.gitignore`.

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript ES6
- **Backend:** Node.js, Express.js
- **API:** OpenWeatherMap API
- **Version Control:** Git & GitHub

## How to Use

1. Start the backend server
2. Open the frontend in your browser
3. Enter a city name
4. Press Enter or click Search
5. View the weather information

## Troubleshooting

**"City not found" error:**
- Check spelling of city name
- Make sure backend server is running

**Backend not connecting:**
- Ensure backend is running on `http://localhost:5000`
- Check if CORS is enabled in server.js

**API Key not working:**
- Verify API key is correct in `.env`
- Get a free key at https://openweathermap.org/api

## Security Notes

✅ API key is stored server-side in `.env`
✅ `.env` file is in `.gitignore` - never committed to GitHub
✅ Frontend doesn't expose sensitive data
✅ CORS is configured for secure requests

## License

MIT License - Feel free to use this project

## Author

Your Name

---

**API Credit:** Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
