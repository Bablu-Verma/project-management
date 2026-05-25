import mongoose from "mongoose";
import crypto from "crypto";
import UserModel from "../models/user.model";
import AccountModel from "../models/account.model";
import WorkspaceModel from "../models/workspace.model";
import RoleModel from "../models/roles-permission.model";
import PasswordResetTokenModel from "../models/password-reset-token.model";
import OtpModel from "../models/otp.model";
import { Roles } from "../enums/role.enum";
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from "../utils/appError";
import MemberModel from "../models/member.model";
import { ProviderEnum } from "../enums/account-provider.enum";
import { sendResetPasswordEmail, sendOtpEmail } from "./email.service";
import { config } from "../config/app.config";

const generateOtp = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const loginOrCreateAccountService = async (data: {
  provider: string;
  displayName: string;
  providerId: string;
  picture?: string;
  email?: string;
}) => {
  const { providerId, provider, displayName, email, picture } = data;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();
    console.log("Started Session...");

    let user = await UserModel.findOne({ email }).session(session);

    if (!user) {
      // Create a new user if it doesn't exist
      user = new UserModel({
        email,
        name: displayName,
        profilePicture: picture || null,
        isEmailVerified: true,
      });
      await user.save({ session });

      const account = new AccountModel({
        userId: user._id,
        provider: provider,
        providerId: providerId,
      });
      await account.save({ session });

      // 3. Create a new workspace for the new user
      const workspace = new WorkspaceModel({
        name: `My Workspace`,
        description: `Workspace created for ${user.name}`,
        owner: user._id,
      });
      await workspace.save({ session });

      const ownerRole = await RoleModel.findOne({
        name: Roles.OWNER,
      }).session(session);

      if (!ownerRole) {
        throw new NotFoundException("Owner role not found");
      }

      const member = new MemberModel({
        userId: user._id,
        workspaceId: workspace._id,
        role: ownerRole._id,
        joinedAt: new Date(),
      });
      await member.save({ session });

      user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
      await user.save({ session });
    }
    await session.commitTransaction();
    session.endSession();
    console.log("End Session...");

    return { user };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  } finally {
    session.endSession();
  }
};

export const registerUserService = async (body: {
  email: string;
  name: string;
  password: string;
}) => {
  const { email, name, password } = body;

  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    throw new BadRequestException("Email already exists");
  }

  const user = new UserModel({
    email,
    name,
    password,
    isEmailVerified: false,
  });
  await user.save();

  const account = new AccountModel({
    userId: user._id,
    provider: ProviderEnum.EMAIL,
    providerId: email,
  });
  await account.save();

  const otp = generateOtp();

  await OtpModel.deleteMany({ userId: user._id, type: "EMAIL_VERIFICATION" });

  await OtpModel.create({
    userId: user._id,
    otp,
    type: "EMAIL_VERIFICATION",
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  await sendOtpEmail(email, otp, name);

  return {
    userId: user._id,
    email,
  };
};

export const verifyUserService = async ({
  email,
  password,
  provider = ProviderEnum.EMAIL,
}: {
  email: string;
  password: string;
  provider?: string;
}) => {
  const account = await AccountModel.findOne({ provider, providerId: email });
  if (!account) {
    throw new NotFoundException("Account not found with this email");
  }

  const user = await UserModel.findById(account.userId);

  if (!user) {
    throw new NotFoundException("User not found for the given account");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new UnauthorizedException("Invalid password");
  }

  if (!user.isEmailVerified) {
    throw new UnauthorizedException("Please verify your email before logging in");
  }

  return user.omitPassword();
};

export const forgotPasswordService = async (email: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    return;
  }

  if (!user.password) {
    throw new BadRequestException(
      "This account uses Google login. Password reset is not available."
    );
  }

  const existingToken = await PasswordResetTokenModel.findOne({ userId: user._id });
  if (existingToken) {
    await PasswordResetTokenModel.deleteOne({ _id: existingToken._id });
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");

  await PasswordResetTokenModel.create({
    userId: user._id,
    token: hashedToken,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  });

  const resetLink = `${config.FRONTEND_ORIGIN}/reset-password?token=${rawToken}&email=${email}`;

  await sendResetPasswordEmail(email, resetLink, user.name || "User");
};

export const resetPasswordService = async (token: string, newPassword: string) => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const resetToken = await PasswordResetTokenModel.findOne({ token: hashedToken });
  if (!resetToken) {
    throw new BadRequestException("Invalid or expired reset token");
  }

  if (resetToken.expiresAt < new Date()) {
    await PasswordResetTokenModel.deleteOne({ _id: resetToken._id });
    throw new BadRequestException("Reset token has expired");
  }

  const user = await UserModel.findById(resetToken.userId);
  if (!user) {
    throw new NotFoundException("User not found");
  }

  user.password = newPassword;
  await user.save();

  await PasswordResetTokenModel.deleteOne({ _id: resetToken._id });
};

export const verifyEmailService = async (email: string, otp: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new NotFoundException("User not found");
  }

  if (user.isEmailVerified) {
    throw new BadRequestException("Email already verified");
  }

  const otpRecord = await OtpModel.findOne({
    userId: user._id,
    otp,
    type: "EMAIL_VERIFICATION",
  });

  if (!otpRecord) {
    throw new BadRequestException("Invalid OTP");
  }

  if (otpRecord.expiresAt < new Date()) {
    await OtpModel.deleteOne({ _id: otpRecord._id });
    throw new BadRequestException("OTP has expired");
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    user.isEmailVerified = true;

    const workspace = new WorkspaceModel({
      name: `My Workspace`,
      description: `Workspace created for ${user.name}`,
      owner: user._id,
    });
    await workspace.save({ session });

    const ownerRole = await RoleModel.findOne({
      name: Roles.OWNER,
    }).session(session);

    if (!ownerRole) {
      throw new NotFoundException("Owner role not found");
    }

    const member = new MemberModel({
      userId: user._id,
      workspaceId: workspace._id,
      role: ownerRole._id,
      joinedAt: new Date(),
    });
    await member.save({ session });

    user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
    await user.save({ session });

    await OtpModel.deleteOne({ _id: otpRecord._id });

    await session.commitTransaction();
    session.endSession();
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  } finally {
    session.endSession();
  }
};

export const resendOtpService = async (email: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    return;
  }

  if (user.isEmailVerified) {
    return;
  }

  await OtpModel.deleteMany({ userId: user._id, type: "EMAIL_VERIFICATION" });

  const otp = generateOtp();

  await OtpModel.create({
    userId: user._id,
    otp,
    type: "EMAIL_VERIFICATION",
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  await sendOtpEmail(email, otp, user.name || "User");
};
