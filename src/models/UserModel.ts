import mongoose, { Model, Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface User extends Document {
  name: string;
  email: string;
  password: string;

  role: "COMPANY_ADMIN" | "TEAM_HEAD" | "DEVELOPER";

  organizationId: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;

  approvalStatus: "PENDING" | "APPROVED" | "REJECTED";

  isVerified: boolean;
  verifyCode?: string;
  verifyCodeExpiry?: Date;

  resetPasswordToken?: string | null;
  resetPasswordExpiry?: number | null;

  createdAt?: Date;
  updatedAt?: Date;

  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema: Schema<User> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["COMPANY_ADMIN", "TEAM_HEAD", "DEVELOPER"],
      default: "DEVELOPER"
    },

    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },

    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team"
    },

    approvalStatus: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
      index: true
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    verifyCode: {
      type: String,
      default: null
    },

    verifyCodeExpiry: {
      type: Date,
      default: null
    },

    resetPasswordToken: {
      type: String,
      default: null
    },

    resetPasswordExpiry: {
      type: Number,
      default: null
    }
  },
  {
    timestamps: true
  }
);


userSchema.index({ email: 1, organizationId: 1 }, { unique: true });

userSchema.pre("save", async function () { if (!this.isModified("password")) return; const salt = await bcrypt.genSalt(10); this.password = await bcrypt.hash(this.password, salt); });


userSchema.methods.comparePassword = async function (
  this: User,
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const User: Model<User> =
  mongoose.models.User || mongoose.model<User>("User", userSchema);

export default User;
