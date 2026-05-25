require('dotenv').config();
const express = require('express');
const ratesRouter = require('./utils/rates');

const app = express();
app.use(express.json());
app.use('/', ratesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));