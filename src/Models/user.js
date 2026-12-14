import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type : String,
        unique:true,
        minLen:[3,"username must greaterthan 3"]
    },
    email:{
        type:String,
        unique:true, 
        require:true
    },
    password:{
        type : String,
        require:true,
        minLength:[8,"password at least 8 character"]
    },
    role:{
         type:String,
        default:"student"
    },
    age:{
        type:Number,
        default :20
    },

     about :String,

     isEmailverify:{
        type:Boolean,
        default :false
    },
       forgetPassword:{
    type:String
       },
       otp:String,
       
      otpExpiry :{
        type :Date
      },
      createAt:{
        type:Date
      }
},
{timestamps:true}
)
 const User = mongoose.model("users",userSchema)
export default User