//before storing the data we have to bcrypt it
  import bcrypt from 'bcryptjs';
  import jwt from "jsonwebtoken";
  import { User } from '../model/UserModel.js';
  import dotenv from "dotenv";
  dotenv.config();
  import {sendEmail} from '../config/Nodemailer.js';
  import { transporter } from '../config/Nodemailer.js';

const register = async (req, res)=>{
   const {name, email, password } = req.body;
   if(!name || !email || !password){
      return res.json({success: false, message: "missing details"});
   }
   try{
      //checking whether email exist or not 
    const existingUser = await User.findOne({email});
     if(existingUser){
       return res.json({success: false, message: "User already exists"});
     }
    const hashedPassword = await bcrypt.hash(password, 10);
     let data = {
         name: name,
         email: email,
         password: hashedPassword, 
     }
     let user = await User.create(data);
      console.log("data successfully added", user);
      //generating jwt token for authentication. one is id and another is jwt secret that stored in my env and expiry date
      const token = jwt.sign({id: user._id},process.env.JWT_SECRET, {expiresIn: '7d'});
      //adding the token into the cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV ==='PRODUCTION',
        sameSite: process.env.NODE_ENV ==='PRODUCTION'?'none':'strict',
        maxAge: 7*24*60*60*1000,
      });
      
       //todo sending  welcome email  to user
         await sendEmail(email);

    return res.json({success: true, message: "Successfully logged in"})
  

   }
   catch(err){
        console.log("User data addition err", err);
   }
} 

  const login = async(req, res) =>{
       const {email, password} = req.body;
       if(!email || !password){
        return res.json({success: false, message: "Email and password are required"});
       }
        try{
           const user = await User.findOne({email});
           if(!user){
           return res.json({success: false, message: "Invalid email" });
           }
           const isMatched = await bcrypt.compare(password, user.password);
           if(!isMatched){
           return res.json({success: false, message: "User not found"});
           }
     //generating jwt token for authentication. one is id and another is jwt secret that stored in my env and expiry date
      const token = jwt.sign({id: user._id},process.env.JWT_SECRET, {expiresIn: '7d'});
      //adding the token into the cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV ==='PRODUCTION',
        sameSite: process.env.NODE_ENV ==='PRODUCTION'?'none':'strict',
        maxAge: 7*24*60*60*1000,
      });

        return res.json({success: true, message: "Successfully logged in"})
    

        }
        catch(err){
            console.log("login err is: ", err);
          return  res.json({success: false, message: err.message})
        }
       }

       const logout = async(req, res)=>{
        //clearing the token now that exist 
         try{
            
        res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV ==='PRODUCTION',
        sameSite: process.env.NODE_ENV ==='PRODUCTION'?'none':'strict',
        maxAge: 7*24*60*60*1000,
            } )
            return res.json({success: true, message: "logged out successfully"})
         }
         catch(err){
            return res.json({success: false, message: err.message});
         }
       }
      
       const sendVerifyOtp = async(req, res)=>{
        try{
           const {userId} = req.body;
           const user = await User.findById(userId);
           if(user.isAccountVerified){
            return res.json({success: false, message: "Account already verified"})
           }

         const Otp = Math.floor( 100000 + Math.random()*900000  ).toString(); 
           user.verifyOtp = Otp;
           user.verifyOtpExpireAt = Date.now() + 15*60*1000;
           await user.save();
           const mailOptions = {
             from: process.env.SENDER_EMAIL,
              to: user.email,
              subject: 'Account Verification Otp',
              text: `Verification Otp is ${Otp}. Verify your account using `
           }
           await transporter.sendMail(mailOptions);
           console.log(user.verifyOtp);
           res.json({success: true, message: "Otp sent successfully"});
        }
        catch(err){
          console.log("SendVerifyOtp err", err);
          return res.json({success: false, message: err.message})
        }
       }
      const verifyEmail = async(req, res)=>{
        const {userId, Otp} = req.body;
        if(!userId || !Otp){
          return res.json({success: false, message: "Missing details"});
        }
        try{
          const user = await User.findById(userId);
          if(!user){
            return res.json({success: false, message: "user not found"});
          }
          console.log("verify Otp is ", Otp , "reserved Otp is", user.verifyOtp );
          if(user.verifyOtp === '' || user.verifyOtp !== Otp ){
            return res.json({sucess: false, message: "Invalid Otp"});
          }
          if(user.verifyOtpExpireAt < Date.now() ){
            return res.json({success: true, message: "Otp expired"});
          }
          user.isAccountVerified = true;
          user.verifyOtp = '';
          user.verifyOtpExpireAt = 0;
          await user.save();
          return res.json({success: true, message: "Email verified Successfully"});
        }
        catch(err){
          console.log("verifyEmail error is :" , err);
        }
      }

      //todo is user Authenticated i.e logged in , used the  middlewares sendingUserId if it found then authenticated
      const isAuthenticated = async(req, res)=>{
        try{
           return res.json({success: true});
        }
        catch(err){
          return res.json({success: false, message: err.message});
        }
      }

      //todo Sending resetPassword otp

      const resetPasswordOtp = async(req, res) =>{
        try{
          const { email } = req.body;
          const user = await User.findOne({email});
          if(!user){
            return res.json({success: false, message: "User not found"});
          }
          console.log(user);
          const Otp = Math.floor( 100000 + Math.random()*900000).toString();
           const mailOptions = {
              from : process.env.SENDER_EMAIL,
              to: email,
              subject: " Reset Password Otp",
              text: ` You reset password Otp is ${Otp}, Enter to reset password  `
           }
            await transporter.sendMail(mailOptions);
            user.resetOtp = Otp;
            user.resetOtpExpireAt = Date.now() + 15*60*1000;
            await user.save();
            return res.json({success: true, message: "Reset Otp sent successfully"});
        }
        catch(err){
         return res.json({ success: false, message: err.message })
        }

      }

      //Handling reset Password 
      const resetPassword = async(req, res)=>{
        const {email, Otp, password, confirmPassword} = req.body;
        if(!email || !Otp || !password || !confirmPassword){
          return res.json({success: false, message: "Missing Information"});
        }
        const user = await User.findOne({email});
        if(!user){
          return res.json({success: false, message: "User not Found "});
        }
        console.log( "user reset" +  user.resetOtp + "Otp is" + Otp);
        if(user.resetOtp === '' || user.resetOtp !== Otp || user.resetOtpExpireAt < Date.now() ){
          return res.json({success: false, message: "Otp not valid, request a new Otp"});
        }

        if(password !== confirmPassword ){
          return res.json({success: false, message: "Password and confirmPassword mismatch"});
        }

        const hashedPassword = await bcrypt.hash(password,10 );
        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = 0;
        await user.save();
        return res.json ({success: true, message: "Congratulations Your password get changed successfully"});
        
      }
       
      //todo get Users Data
      const getUserData = async (req, res)=>{
        try{
          const {userId} = req.body;
          const user = await User.findById(userId);
          console.log(user);
          const  data = {
             name: user.name,
             email: user.email,
             isAccountVerified: user.isAccountVerified,
          }
          return res.json({success: true, message: data});
        }
        catch(err){
          return res.json({success: false, message: err.message});
        }
      }

       export {register, login, logout, sendVerifyOtp, verifyEmail, isAuthenticated, resetPasswordOtp, resetPassword, getUserData};