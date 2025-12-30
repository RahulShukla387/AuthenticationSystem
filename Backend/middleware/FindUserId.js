import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const sendingUserId = async (req, res, next)=>{
   const { token } = req.cookies;
   if(!token){
    return res.json({success: false, message: "Not authorized login again"});

   }  

   try{
    const decodeToken =  jwt.verify(token, process.env.JWT_SECRET );
      if(decodeToken.id){
        req.body.userId = decodeToken.id;
      }else{
        return res.json({success: false, message: "Unauthorized user login again"})
    }
    next();
   }
   catch(err){
   return res.json({success: false, message: err.message});
   }
}
export { sendingUserId }