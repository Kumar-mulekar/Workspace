import express from "express"
import connectDb from "./config/db.js";
import dotenv from "dotenv";
import Task from "./model/taskModel.js"
import authRouter from "./routes/authRoute.js"

const app = express();
dotenv.config();
connectDb();

//middleware
app.use(express.json());
//




app.get("/",async(req,res)=>{
    const result = await Task.find();
    // console.log(result);
    res.status(200).json(result);
});

app.use("/auth",authRouter);

app.listen(process.env.PORT,()=>{
    console.log("Server is ON");
})