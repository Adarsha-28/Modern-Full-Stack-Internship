const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const app = express(); // connecting frontend and backend
app.use(express.json()); // Converting all data to json
app.use(cors());
app.listen(5000,()=>{
    console.log("Server is running on Port 5000");
});

const userRoutes = require("./Routers/UserRoutes"); 
app.use("/api/user",userRoutes);

mongoose
.connect(process.env.MONGO_URL)
.then(()=> {
    console.log("MongoDB Connected Successfully");
})
.catch((err)=>{
    console.log("MongoDB Not Connected");
})