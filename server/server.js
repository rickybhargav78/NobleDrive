import express, { response } from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

//initialize Express App(we will add cors and json to pass all the request using json method)
const app=express()

//Connect Database
await connectDB()

//Middleware
app.use(cors());
app.use(express.json());

//we will create a route for our application
app.get('/' , (req,res)=> res.send("Server is running"))

//we are creating api endpoint for the user and owner
app.use('/api/user',userRouter)
app.use('/api/owner',ownerRouter)
app.use('/api/bookings',bookingRouter)

//add the port number to start our backned server
const PORT =process.env.PORT || 3000;

//now we can start the express server
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`))