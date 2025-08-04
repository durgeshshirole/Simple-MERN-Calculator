const express = require('express');
const cors = require('cors');
const calculatorRoute = require('./routes/calculator');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/calculate', calculatorRoute);

module.exports = app;
