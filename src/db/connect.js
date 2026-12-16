import mongoose from "mongoose";
// const connectDB= async()=>{
//      let isConnected = false; 
//     try {
//         if (isConnected) {
//       console.log("DB already connected");
//       return;
//     }
//         await mongoose.connect(process.env.MONGO_URI)
//           isConnected = true;
//         console.log("Monogo  bd is connect...");
        
//      } catch (error) {
//          console.log(error.message);
         
//      }
// }


let cached = globalThis.mongoose;

if (!cached) {
    cached = globalThis.mongoose = {
        conn: null,
        promise: null
    };
}

const connectDB = async () => {
    if (cached.conn) {
        return cached.conn;
    }

    try {
        if (!cached.promise) {
            cached.promise = mongoose.connect(process.env.MONGO_URI);
            console.log("MONGO DB connected...");
            
        }

        cached.conn = await cached.promise;

        console.log("MongoDB connected successfully");

        return cached.conn;

    } catch (error) {
        cached.promise = null;
        cached.conn = null;

        console.log("MongoDB connection error:", error.message);

        throw error;
    }
}

export default connectDB