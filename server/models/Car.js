import mongoose from "mongoose";
//to store any data in mongodb we have to create the models
const {ObjectId}=mongoose.Schema.Types
const carSchema=new mongoose.Schema({
    owner:{type:ObjectId,ref:'User'},
    brand:{type:String,required:true},
    model:{type:String,required:true},
    image:{type:String,required:true},
    year:{type:Number,required:true},
    category:{type:String,required:true},
    seating_capacity:{type:Number,required:true},
    fuel_type:{type:String,required:true},
    transmission:{type:String,required:true},
    pricePerDay:{type:Number,required:true},
    location:{type:String,required:true},
    description:{type:String,required:true},
    isAvaliable:{type:Boolean,default:true}
},{timestamps:true})

//using this schema we will create a model

const Car= mongoose.model('Car',carSchema)

export default Car