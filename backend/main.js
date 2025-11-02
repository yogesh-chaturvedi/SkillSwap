const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config();
require('./Models/db')
const bodyParser = require('body-parser')
const cors = require('cors')
const cookieParser = require("cookie-parser");
const AuthRoutes = require('./Routes/AuthRoutes')

const port = 3000 || process.env.PORT
app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.ORIGIN,
    credentials: true  // if using cookies
}))


app.get('/', (req, res) => {
    res.send('Hello skill swap World!')
})

app.use('/auth', AuthRoutes)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
