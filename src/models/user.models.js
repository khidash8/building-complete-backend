import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    avatar: {
      type: {
        url: String,
        localPath: String,
      },
      default: {
        url: "https://placehold.co/200x200",
        localPath: "",
      },
    },
    username: {
      type: String,
      require: true,
      unique: true,
      index: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      require: true,
      trim: true,
    },
    fullName: {
      type: String,
      require: true,
      trim: true,
    },
    password: {
      type: String,
      require: [true, "Password is imminent!!"],
    },
    isEmailVerified: {
      type: Boolean,
    },
    refreshToken: {
      type: String,
    },
    forgotPasswordTocken: {
      type: String,
    },
    forgotPasswordExpiry: {
      type: Date,
    },
    emailVerificationToken: {
      type: String,
    },
    emailVerificationExpiry: {
      type: Date,
    },
  },
  {
    
  },
);

export const User = mongoose.model("User", userSchema);
