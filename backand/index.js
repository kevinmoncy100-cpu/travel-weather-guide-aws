require("dotenv").config();

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const useragent = require('express-useragent');

const app = express();
const PORT = 4000;

app.use(helmet());

// CORS
app.use(cors());

// BODY PARSER (to read JSON body from Postman)
app.use(bodyParser.json({ limit: '150mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '150mb' }));



app.use(useragent.express());


// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("DATABASE CONNECTED SUCCESSFULLY");
    })
    .catch((err) => {
        console.log("Database connection error");
        console.log(err);
    });


// ROUTES
const users = require('./src/routes/users.routes');
app.use(users);


// SERVER START
app.listen(PORT, () => {
    console.log("SERVER RUNNING ON PORT:", PORT);
});