import user from "../Models/user.js"
import jwt from "jsonwebtoken"

const errorMiddleware= ((err,req,res,next)=>{
   console.log("Error middleware--->>",err);
      next()
    const statusCode = err?.statusCode||500
    const message = err||err?.message||"bad request"
 return res.status(statusCode).json({
    status:false,  
    message:message,
 })
})


const validateUser = async(req,res,next)=>{
     const token = req.headers.authorization && req.headers.authorization.split(" ")[1] 
       console.log("Token..>>>",token);
       
     if (!token) {
           throw new Error("Token not provied!!!");    
       }  
       const decode = jwt.verify(token,process.env.JWT_SECRET)
         if (decode) {
          req.user = decode
         }
    next()   

}


export {errorMiddleware,validateUser} 
