import express from "express"
import connectDb from "./config/db.js";
import dotenv from"dotenv";
import Task from "./model/taskModel.js"

const app = express();
dotenv.config();
connectDb();



app.get("/",async(req,res)=>{
    const result = await Task.find();
    // console.log(result);
    res.status(200).json(result);
});

app.listen(process.env.PORT,()=>{
    console.log("Server is ON");
})