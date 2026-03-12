const axios = require("axios")

const API_KEY = process.env.API_KEY

async function getWeather(city){

    const weatherURL =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

    const forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    // console.log(forecastURL)

    const weather = await axios.get(weatherURL)
    const forecast = await axios.get(forecastURL)

    return {
        weather: weather.data,
        forecast: forecast.data.list
    }
}

module.exports = { getWeather }