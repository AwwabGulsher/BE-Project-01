import express from "express";
import {signup,login,updateUser, deleteUser,findUser } from "../Controller/userController.js";
import { validateUser } from "../middleware/errorMiddleware.js";


const userRoutes= express.Router()
userRoutes.post("/signup",signup)
userRoutes.post("/login",login)
userRoutes.put("/update-user",validateUser,updateUser)
userRoutes.delete("/",validateUser,deleteUser)
userRoutes.get("/",validateUser,findUser)
export default userRoutes