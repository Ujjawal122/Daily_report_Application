import mongoose, { Model, Schema } from "mongoose";

export interface Team extends Document{
    name:string;
    organizationId:mongoose.Types.ObjectId;
    teamHead:mongoose.Types.ObjectId;
}

const teamSchema:Schema<Team>=new Schema({
    name:{

        type:String,
        required:true
    },
    organizationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Organization",
        required:true 
    },
    
    teamHead:{
        type:mongoose.Schema.Types.ObjectId,ref:"User"
    }
},{timestamps:true})

const Team:Model<Team>=mongoose.models.Team||mongoose.model<Team>("Team",teamSchema)

export default Team;