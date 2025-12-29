require('dotenv').config()
const cors = require('cors')

const express = require('express')
const morgan = require('morgan')
const workoutsRoutes = require('./routes/workouts')
const userRoutes = require('./routes/user')
const mongoose = require('mongoose')

// express app
const app = express()

// connect to database
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        // listen for requests
        app.listen(process.env.PORT, () => {
            console.log('Connected to database')
            console.log('listening on port', process.env.PORT)
        })
    })
    .catch(err => console.log(err))

// middleware
app.use(express.json())
app.use(morgan('dev'))

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// routes
app.use('/api/workouts', workoutsRoutes)
app.use('/api/user', userRoutes)

