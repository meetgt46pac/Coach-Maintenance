
require('dotenv').config();

require('dotenv').config(); 

// --- ADD THESE DEBUG LINES ---
console.log("Loading Environment Variables...");
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI);
// -----------------------------


// ... rest of your code
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

//Routes
const brakeRoute = require('./routes/brakeRoute')


const app = express();

connectDB();


//middleware
app.use(cors());
app.use(express.json()); 


//Routes
app.use('/api/brake', brakeRoute);


const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`🚀 MVC Server running ${PORT}`);
});