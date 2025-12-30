import { Router } from "express";
import express from "express"
import { login, register, logout, sendVerifyOtp, verifyEmail, isAuthenticated, resetPassword, resetPasswordOtp, getUserData } from "../controller/AddInUserModel.js";
import { sendingUserId } from "../middleware/FindUserId.js";
 const authRouter = express.Router();
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.post("/send-verify-Otp", sendingUserId, sendVerifyOtp);
authRouter.post("/verify-account", sendingUserId, verifyEmail);
authRouter.post("/isAuthenticated", sendingUserId, isAuthenticated);
authRouter.post("/resetPasswordOtp", resetPasswordOtp);
authRouter.post("/resetPassword", resetPassword);
authRouter.post("/getUserData", sendingUserId, getUserData );
export default authRouter;