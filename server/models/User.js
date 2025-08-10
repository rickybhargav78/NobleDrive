import mongoose from "mongoose";
//to store any data in mongodb we have to create the models
const userSchema =new mongoose.Schema({
    name: {type:String,required:true},
    email: {type:String,required:true,unique:true},
    password: {type:String,required:true},
    role: {type:String,enum:["owner","user"],default:'user'},
    image: {type:String,default:''},
},{timestamps:true})

const User =mongoose.model('User',userSchema) 

export default User