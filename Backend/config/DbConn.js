import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const DBURL =  process.env.DBURL;
let dbConnect = async () =>{
    try{

        await mongoose.connect(DBURL);
        console.log("database connected successfully");
    }
   catch(err){
     console.log("database connection error is ", err);
   }
}

export default dbConnect;