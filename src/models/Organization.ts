import mongoose, { Schema, Document, Model } from "mongoose";

export interface Organization extends Document {
  name: string;
  domain?: string;
  createdBy?: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const OrganizationSchema: Schema<Organization> = new Schema(
  {
    name: {
      type: String,
      unique: true,
      required: true
    },
    domain: {
      type: String
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
        required:false
    }
  },
  { timestamps: true }
);

const Organization: Model<Organization> =
  mongoose.models.Organization ||
  mongoose.model<Organization>("Organization", OrganizationSchema);

export default Organization;
