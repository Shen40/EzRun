const express = require("express");
const mongoose = require("mongoose");
const cors  = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json()); 

app.get("/api/run", (req,res)=>{
    res.json({message: "Server is up"})
})

const start = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB")

        const port = process.env.PORT || 5000; 
        app.listen(port, ()=> console.log(`Server Listening on ${port}`))
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

start(); 
