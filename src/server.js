import dotenv from "dotenv";
dotenv.config();

import   app  from "./src/app.js";
import  connectDB from "./db/connect.js";

// connect database
// const PORT = 5000||process.env.PORT
// app.listen(PORT,()=>{
//    console.log("the server is runing on",PORT);
  connectDB()
// })

// export express app
export default app;
