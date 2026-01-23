const express = require("express")
const bodyParser = require("body-parser")
const authRoutes = require("./routes/auth")
require('dotenv').config()
var cors = require('cors')

// const allowedOrigins = [
//   'https://d-chill.lat',
//   'http://localhost:5500'
// ];

const allowedOrigins = process.env.CORS_ORIGINS?.split(',') ?? []

console.log(allowedOrigins)

const app = express()
// app.options('*', cors())

app.use(cors({
  origin: function (origin, cb) {
    console.log(origin)
    if (!origin) return cb(null, true)
    
    if (allowedOrigins.includes(origin)) return cb(null, true);
    
    cb(new Error('Not allowed by CORS'));
  }
}))


app.use(bodyParser.json())

app.use("/auth", authRoutes)

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))