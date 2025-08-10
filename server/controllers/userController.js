import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Car from "../models/Car.js";

// Generate JWT Token
const generateToken=(userId)=>{
    const payload =userId;
    return jwt.sign(payload,process.env.JWT_SECRET)

}
//this function will get executed whenever we will hit userRegistration Route
export const registerUser=async (req,res)=>{
    try{
       const {name,email,password}=req.body
       if(!name || !email || !password || password.length<8){
        return res.json({success:false,message:'fill all the fields'})
       }

       //we will check whether this user already exist or not
        const userExists= await User.findOne({email})
        if(userExists){
            return res.json({success:false,message:'User already exists'})
        }
        //encrypting the password
        const hashedPassword =await bcrypt.hash(password,10)
        //store the userdata in database
        const user =await User.create({name,email,password:hashedPassword})
        
        //in mongodb we have to generate a token and this token will be sent in the response
        //using this token we will allow the user to access our website restricted pages
        //to generate the token we have added jsonweb token package
        const token=generateToken(user._id.toString())
        res.json({success:true,token})  
    }  
    catch(error){
        console.log(error.message);
        res.json({success:false,message:error.message})

    }
}

//User Login
export const loginUser=async (req,res)=>{
    try{
        const {email,password}=req.body
        const user=await User.findOne({email})
        if(!user){
            return res.json({success:false,message:"User not found"})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({success:false,message:"Incorrect Password"})
        }
        //if user is avai and pass is matching then we will allow the user to login and send the token also
         const token=generateToken(user._id.toString())
         res.json({success:true,token})  
 
    }
    catch(error){
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}

//get user data using Token (JWT)
export const getUserData =async(req, res)=>{
    try{
       const {user}=req;
       res.json({success:true,user})
    }
    catch(error){
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}

//Get all cars for the frontend
export const getCars =async(req, res)=>{
    try{
      const cars= await Car.find({isAvaliable:true})
      res.json({success:true,cars})
    }
    catch(error){
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}