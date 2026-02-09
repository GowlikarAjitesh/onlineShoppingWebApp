require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;


//connect to db

//middleware
app.use(express.json())


//routes


app.listen(PORT, ()=> {
    console.log(`Server is Listening to the Port: ${PORT}`);
});


