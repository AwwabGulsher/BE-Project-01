import { sucsessRes } from "./responseHandler/Succsees.js"
import {v4 as uuidv4} from "uuid"
import { sendEmailOTP } from "../../services/email.js"
import User from "../Models/user.js"
import bcrypt from "bcryptjs"

const resendOTP = async(req,res,next)=>{
   
   try {
     const body =  req.body
   //   console.log(body);
     if (!body.email) {
         throw new Error("Email required...")    
      }

      const user= await User.findOne({email:body.email});
        if (!user) {
            throw new Error("User not found...")
         }

         user.otp= null
         user.otpExpiry=null
        
          const otp = uuidv4().slice(0,5)
         const otpExpiry = Date.now()+120000
    
           user.otp= otp;
         user.otpExpiry=otpExpiry
        const returnSendoyp = await sendEmailOTP(body.email,otp)
         await user.save()
         sucsessRes(200,true,`resend otp to ${returnSendoyp}`,undefined,"JWT",res)
                       
  } catch (error) {
      next(error.message)
  }
 

}
  
const verifyOTP=async(req,res,next)=>{
   try {
     const body =  req.body
   //   console.log(body);
     if (!body.otp||!body.email) {
         throw new Error("OTP and Email are required...")    
      }

      const user= await User.findOne({email:body.email});
        if (!user) {
            throw new Error("user not found...")
         }
            if (user.otp > Date.now()) {
                throw new Error("OTP Expired...");               
            }
           if (user.otp !=body.otp) {
               throw new Error("Invaild OTP");
           }

           if (user.otp ===body.otp) {
               user.otp= null
              user.otpExpiry =null;
            user.isEmailverify = true
           }
         await user.save()
         sucsessRes(200,true,`Email verify sucsessfully!!!`,undefined,"JWT",res)
                       
  } catch (error) {
      next(error.message)
  }
}

const forgetPassword = async(req,res,next)=>{
  try {
    const sixCharPass = uuidv4().slice(0,6)
      const {email} = req.body;
      let user;
      if (email) {
          user= await User.findOne({email:email})
      }
        if(!email){
          throw new Error("Email reqiured....")
        }
    const resturnEmail = await sendEmailOTP(email,sixCharPass)
          user.forgetPassword = sixCharPass;
         console.log(resturnEmail);
          await  user.save()

      sucsessRes(200,true,`password sent to email`,undefined,"JWT",res)
  } catch (error) {
      next(error.message)
  }
}

const updatePassword = async(req,res,next)=>{
  let user;
  try {
    const {password,newPass,confrimPass,email} = req.body
        if (email) {
          user = await User.findOne({email:email})
       }
    if (!password||!newPass||!confrimPass||!email) {
       throw new Error("All Feilds are required...");

    }
    if (password != user.forgetPassword) {
      throw new Error("Incorrect password");
    }
    if (newPass != confrimPass) {
        throw new Error("new password or confrim password not matched??");
    }else{
      const hash = await bcrypt.hash(confrimPass, 12);
         user.password = hash
    }
      user.forgetPassword=null
          await user.save()
    return sucsessRes(200,true,`password update sucessFully!!`,undefined,"JWT",res)
 
 } catch (error) {
    next(error.message)
 }
}
export {resendOTP,verifyOTP,forgetPassword,updatePassword}
