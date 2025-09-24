const express = require('express');

//dotenv config
require('dotenv').config();

//database connect
const connectDB = require('./db.js')

connectDB();

const app = express();
const PORT = process.env.PORT || 4000;

//Middleware to link parse JSON bodies
app.use(express.json());

//Middleware to link parse JSON routes
app.use("/users", require("./routes/usersrun.js"));

//Middleware to confirm connection
app.listen(PORT, () => {
    console.log(`server running on port http://localhost:${PORT}`);
});