import UserModel from "../models/user.model";
import { BadRequestException, UnauthorizedException } from "../utils/appError";

export const getCurrentUserService = async (userId: string) => {
  const user = await UserModel.findById(userId)
    .populate("currentWorkspace");

  if (!user) {
    throw new BadRequestException("User not found");
  }

  const hasPassword = !!user.password;

  return {
    user: user.omitPassword(),
    hasPassword,
  };
};

export const updateUserProfileService = async (
  userId: string,
  data: { name?: string; profilePicture?: string | null }
) => {
  const user = await UserModel.findById(userId);

  if (!user) {
    throw new BadRequestException("User not found");
  }

  if (data.name !== undefined) user.name = data.name;
  if (data.profilePicture !== undefined) user.profilePicture = data.profilePicture;

  await user.save();

  return { user: user.omitPassword() };
};

export const changePasswordService = async (
  userId: string,
  currentPassword: string,
  newPassword: string
) => {
  const user = await UserModel.findById(userId).select("+password");

  if (!user) {
    throw new BadRequestException("User not found");
  }

  if (!user.password) {
    throw new BadRequestException(
      "You signed in with Google. Password management is not available for Google accounts."
    );
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new UnauthorizedException("Current password is incorrect");
  }

  user.password = newPassword;
  await user.save();

  return { message: "Password changed successfully" };
};
