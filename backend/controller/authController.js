import User from "../model/userModel.js"
import bcrypt from "bcrypt";
export const signUp = async (req,res,next)=>{
    const {name,email,password}=req.body;

    if(
        !name ||
        !email ||
        !password ||
        name == '' ||
        email == '' ||
        password == ''
    ){
        res.status(400).json({"status": "error","msg":"Bad Request"});
        return;
    }

    const singleUser = await User.findOne({email});
    if(singleUser){
        res.status(400).json({"status": "error","msg":"User already exist"});
        return;
    }
    const hashPass = bcrypt.hashSync(password,10);
    const newUser = new User({
        name,
        email,
        password: hashPass
    })
    await newUser.save();
    console.log(singleUser);

    res.status(200).json({"status": "success","msg":"ok"});
}
export const signIn = async (req,res)=>{
    const {email,password} = req.body;
    const singleUser= await User.findOne({email});
    if(!singleUser){
        res.status(400).json({"msg":"User Not Found"});
        return;
    }
    const isValid=bcrypt.compareSync(password,singleUser.password);
    console.log(isValid);
    res.status(200).json({status: "success",msg: isValid?"Valid":"invalid"});
}
export const registerUser = async (req,res)=>{
    const {name,about,gender,version,food}=req.body;
    res.status(200).json({"status":"ok"})
}