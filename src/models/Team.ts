import mongoose, { Model, Schema } from "mongoose";

export interface Team extends Document{
    name:string;
    headId?:mongoose.Types.ObjectId;
}

const teamSchema:Schema<Team>=new Schema({
    name:{

        type:String,
        required:true
    },
    headId:{
        type:mongoose.Schema.Types.ObjectId,ref:"User"
    }
},{timestamps:true})

const Team:Model<Team>=mongoose.models.Team||mongoose.model<Team>("Team",teamSchema)

export default Team;