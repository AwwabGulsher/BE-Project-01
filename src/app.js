import express from "express"
import dotenv from "dotenv"
import userRoutes from "./routes/userRoute.js"
import { errorMiddleware } from "./middleware/errorMiddleware.js"
import connectDB from "./db/connect.js"
import { authRoutes } from "./routes/authRoute.js"
 import cors from "cors"

const app = express()
dotenv.config()

app.use(express.json())

app.use(cors())



app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});


const PORT = 5000||process.env.PORT
// app.listen(PORT,()=>{
//    console.log("the server is runing on",PORT);
//     connectDB()
// })

// app.get("/",(req,res)=>{
//     res.send("Hey Awwab gulsher")
// })


//   users route //
app.use("/api/users",userRoutes)

// auth Route
app.use("/api/auth",authRoutes)
// error middleware
app.use(errorMiddleware)
// next()

export  default app  