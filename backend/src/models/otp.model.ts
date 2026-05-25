import mongoose, { Document, Schema } from "mongoose";

export interface OtpDocument extends Document {
  userId: mongoose.Types.ObjectId;
  otp: string;
  type: "EMAIL_VERIFICATION" | "PASSWORD_RESET";
  expiresAt: Date;
  createdAt: Date;
}

const otpSchema = new Schema<OtpDocument>({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["EMAIL_VERIFICATION", "PASSWORD_RESET"],
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const OtpModel = mongoose.model<OtpDocument>("Otp", otpSchema);
export default OtpModel;
