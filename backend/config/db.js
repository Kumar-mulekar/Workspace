import mongoose from 'mongoose';

const connectDb= async ()=>{
    const uri = process.env.MONGO_DB;
    console.log(uri);
    try{
        await mongoose.connect(uri);
        console.log("DB Connected");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}
export default connectDb;