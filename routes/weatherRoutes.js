const express = require("express")
const router = express.Router()

const { getWeather } = require("../services/weatherService")

router.get("/",(req,res)=>{
    res.render("index")
})

router.post("/weather", async (req,res)=>{

    const city = req.body.city

    try{

        const data = await getWeather(city)

        res.json({
            weather:data.weather,
            forecast:data.forecast.slice(0,8)
        })

    }catch(err){

        res.status(500).json({error:"City not found"})

    }

})

module.exports = router