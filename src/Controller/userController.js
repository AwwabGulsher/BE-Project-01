import { sucsessRes } from "./responseHandler/Succsees.js"
import bcrypt from "bcryptjs"
import {v4 as uuidv4} from "uuid"
import User from "../Models/user.js"
import { sendEmailOTP } from "../../services/email.js"
import jwt from "jsonwebtoken"


const signup = async(req,res,next)=>{
   const body =  req.body
   try {
      if (!body.email||!body.password||!body.username) {
         throw new Error("all Fields are required...")    
      }

       const isexsisUser= await User.findOne({email:body.email},
         {username:body.username});

            if (isexsisUser) {
               throw new Error("Email alredy exsist...")
            }
            const otp = uuidv4().slice(0,5)
            const otpExpiry = Date.now()+60000
      const userdata = new User(body)
      //   console.log(otp);
        
   const hash = await bcrypt.hash(body.password, 12);
   userdata.password = hash
  
   userdata.otp=otp;
    userdata.otpExpiry=otpExpiry;
    await userdata.save()
    const returnSendoyp = await sendEmailOTP(body.email,otp)
    console.log("returnSendoyp.>>>>",returnSendoyp);
    
      sucsessRes(200,true,`user signup sucessfully and`,undefined,"JWT",res)
   } 
   catch (error) {
      next(error.message)
   }
}

const login = async(req,res,next)=>{
   let token;   
   try {
      const {email,password} = req.body
      if (!email|| !password ) {
         throw new Error("All feilds are required!!!");
         
      }
      
     const  user = await User.findOne({email:email})
        if (!user) {
          throw new Error("User not found..");
          
        }
     const matchedPassword = await bcrypt.compare(password,user.password);
   //  console.log("kia mila.>>>>",matchedPassword);
    
      if (!matchedPassword) {
          throw new Error("invalid crential!!");
          
      }
    if (matchedPassword) {
       token = jwt.sign({ id: user._id , email:user.email},process.env.JWT_SECRET ,{expiresIn: 60 * 60} );
    }
          await user.save()
      sucsessRes(200,true,"user signup sucsessfully",undefined,token,res)
  } catch (error) {
   next(error.message)
  }
}

const updateUser = async(req,res,next)=>{
 try {
    const userDetail= req.body
    const token = req.headers.authorization && req.headers.authorization.split(" ")[1] 
      console.log("Token..>>>",token);
      
    if (!token) {
          throw new Error("Token not provied!!!");    
      }  

      const decode = jwt.verify(token,process.env.JWT_SECRET)
       const updateDetail = await User.findByIdAndUpdate(decode.id,userDetail)

       sucsessRes(200,true,"user update sucsessfully",undefined,null,res)
 } catch (error) {
   next(error.message)
 }
}


const deleteUser = async(req,res,next)=>{
 try {
     const currentUser = req.user
       console.log(currentUser); 


     if (currentUser) {
           sucsessRes(200,true,"user deleted sucsessfully",undefined,null,res)
            await User.findByIdAndDelete(currentUser.id)
        }
        sucsessRes(200,true,"user deleted sucesfully..",undefined,null,res)
 } catch (error) {
   next(error.message)
 }
}

const findUser = async(req,res,next)=>{
  try {
     const currentUser = req.user;
       if (!currentUser) {
          throw new Error("Failed to find user ???");
          
       } 
     if (currentUser) {
          const getUser = await User.findOne({email:currentUser.email})  
          sucsessRes(200,true,"User find sucessfully",getUser,null,res)
       }
  } catch (error) {
     next(error.message)
  }
}

export {signup,login,updateUser,deleteUser,findUser}