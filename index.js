const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

let app = express();
let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is missing"],
        minlength: [3, "Minimum length of name should be 3"]
    },
    age: {
        type: Number,
        required: [true, "Age is missing"],
        min: [15, "Minimum age should be 15"]
    },
    email: {
        type: String,
        unique: [true, "Email is already registered"],
        required: [true, "Email is missing"],
    },
    password: {
        type: String,
        required: [true, "Password is missing"]
    },
    role: {
        type: String,
        required: [true, "Role is missing"],
        enum: ["user", "admin"]
    }
}, { timestamps: true });

let userModel = mongoose.model("users",userSchema);
app.post("/register",(req,res)=>{
    let body=req.body;
    userModel.create(body)
    .then(()=>console.log("User Registered")
    .catch(()=>console.log(err))
    )
})
app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})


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