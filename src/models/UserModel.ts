
import mongoose,{Model, Schema,Document} from "mongoose"
import bcrypt from "bcryptjs"


export interface User extends Document{
    name:string;
    email:string;
    password:string;
    role:"COMPANY_ADMIN"|"TEAM_HEAD"|"DEVELOPER";
    teamId?:mongoose.Types.ObjectId;
    verifyCode?:string;
    verifyCodeExpiry?:Date;
    isVerified:boolean;
    resetPasswordToken?:string|null;
    resetPasswordExpiry?:number|null;
    createdAt?:Date;
      updatedAt?: Date;



    
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema:Schema<User>=new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["COMPANY_ADMIN","TEAM_HEAD","DEVELOPER"],
        default:"DEVELOPER"
    },
    teamId:{
        type:mongoose.Schema.Types.ObjectId,ref:"Team"
    },
    verifyCode:{
            type:String,
            required:[false,"verify Code is required"],
            default: ""
        },
         verifyCodeExpiry:{
            type:Date,
            required:[false,"verify Code expiry is required"],
            default: null
        },
        isVerified:{
            type:Boolean,
            default:false
        },
         resetPasswordToken:{
          type:String,
          default:null
        },
        resetPasswordExpiry:{
          type:Number,
          default:null
        }

},{timestamps:{createdAt:true,updatedAt:false}})



userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});



userSchema.methods.comparePassword = async function (
  this: User,
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const User:Model<User>=mongoose.models.User||mongoose.model<User>("User",userSchema)
   
export default User;