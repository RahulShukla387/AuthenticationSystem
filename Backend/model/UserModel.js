import mongoose from "mongoose";
let UserSchema = new mongoose.Schema({
 name: {
    type: String,
    required: true,   
 },
 email: {
    type: String,
    required: true,   
    unique: true,
 },
 password: {
    type: String,
    required: true,  
 },
 verifyOtp: {
    type: String, 
    default: "",
 },
 
 verifyOtpExpireAt: {
    type: Number, 
    default: 0,
 },
 isAccountVerified: {
    type: Boolean,
    default: false
 },
 resetOtp: {
    type: String,
    default: "",
 },
 resetOtpExpireAt: {
    type: Number,
    default: 0,
 },
})
// here first line is use to check whether already User present if not then it will create.
const User = mongoose.models.User || mongoose.model("User", UserSchema);


export { User }