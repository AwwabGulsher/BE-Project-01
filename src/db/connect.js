import mongoose from "mongoose";
const connectDB= async()=>{
     let isConnected = false; 
    try {
        if (isConnected) {
      console.log("DB already connected");
      return;
    }
        await mongoose.connect(process.env.MONGO_URI)
          isConnected = true;
        console.log("Monogo  bd is connect...");
        
     } catch (error) {
         console.log(error.message);
         
     }
}

export default connectDB