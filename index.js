const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

let app = express();


mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("MongoDB connected successfully");
})
.catch((err)=>{
    console.log(err);
})

app.listen(process.env.port,()=>{
    console.log(`Server is running on port 3000`);
}
);