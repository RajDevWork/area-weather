const express = require("express")
const path = require("path")
require("dotenv").config()

const weatherRoutes = require("./routes/weatherRoutes")

const app = express()

app.set("view engine","ejs")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))

app.use("/",weatherRoutes)

const PORT = 3000

app.listen(PORT,()=>{
    console.log("Server running on port",PORT)
})