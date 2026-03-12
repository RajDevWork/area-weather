# WeatherApp

A simple Node.js/Express application that fetches and displays weather data.
This project demonstrates how to build a small web service that interacts with a
third-party weather API and renders results with EJS templates.

---

## 🧩 Features

- Use of **Express** for routing and server setup
- Fetch weather data from an external API (e.g. OpenWeatherMap)
- EJS-based templating for dynamic HTML rendering
- Modular structure with routes and services separated
- Static assets (CSS/JS) served from `public/` folder

## 🚀 Getting Started

### Prerequisites

- Node.js (v12 or later)
- npm (Node package manager)

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url> weatherApp
   cd weatherApp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your API key:
   ```env
   WEATHER_API_KEY=your_api_key_here
   ```
   > You can obtain a key from [OpenWeatherMap](https://openweathermap.org/).

4. Start the development server:
   ```bash
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000`.

## 🗂 Project Structure

```
├── app.js                 # Express application entry point
├── package.json           # npm configuration and dependencies
├── public/                # Static assets (CSS, JS, images)
│   ├── css/style.css
│   └── js/chart.js
├── routes/                # Express route definitions
│   └── weatherRoutes.js
├── services/              # Business logic (API calls, data processing)
│   └── weatherService.js
└── views/                 # EJS templates
    ├── dashboard.ejs
    ├── error.ejs
    ├── index.ejs
    └── partials/
        ├── footer.ejs
        └── header.ejs
```

## 🛠 Usage

- Enter a city name on the homepage to retrieve current weather.
- View charts and data visualizations (if implemented) on the dashboard.
- Errors are handled gracefully and shown on an `error.ejs` page.

## 📦 Dependencies

```json
{
  "dependencies": {
    "axios": "^0.21.1",
    "ejs": "^3.1.5",
    "express": "^4.17.1",
    "dotenv": "^8.2.0"
  }
}
```