require('dotenv').config()
const express = require('express')
const connectToDB = require('./database/db')
const productRoutes = require('./routes/product-routes')

//create app
const app = express()

//localhost port
const PORT = process.env.PORT

//middleware
app.use(express.json())

//connect to db
connectToDB()

//routes
app.use('/api/products', productRoutes)

//create server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
