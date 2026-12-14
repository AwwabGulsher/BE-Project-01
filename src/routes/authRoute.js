import  {resendOTP,verifyOTP,forgetPassword, updatePassword}  from "../Controller/authController.js"
import express from "express"
const authRoutes = express.Router()
authRoutes.post("/resend-otp",resendOTP)
authRoutes.post("/verify-otp",verifyOTP)
authRoutes.post("/forget-password",forgetPassword)
authRoutes.post("/update-password",updatePassword)

export {authRoutes} 