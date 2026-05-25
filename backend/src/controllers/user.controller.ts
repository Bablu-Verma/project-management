import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { HTTPSTATUS } from "../config/http.config";
import {
  getCurrentUserService,
  updateUserProfileService,
  changePasswordService,
} from "../services/user.service";
import {
  updateProfileSchema,
  changePasswordSchema,
} from "../validation/user.validation";

export const getCurrentUserController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(HTTPSTATUS.OK).json({
        message: "No authenticated user",
        user: null,
      });
    }

    const { user, hasPassword } = await getCurrentUserService(userId);

    return res.status(HTTPSTATUS.OK).json({
      message: "User fetch successfully",
      user,
      hasPassword,
    });
  }
);

export const updateProfileController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: "Unauthorized. Please log in.",
      });
    }

    const body = updateProfileSchema.parse(req.body);

    const { user } = await updateUserProfileService(userId, body);

    return res.status(HTTPSTATUS.OK).json({
      message: "Profile updated successfully",
      user,
    });
  }
);

export const changePasswordController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: "Unauthorized. Please log in.",
      });
    }

    const { currentPassword, newPassword } = changePasswordSchema.parse(
      req.body
    );

    await changePasswordService(userId, currentPassword, newPassword);

    return res.status(HTTPSTATUS.OK).json({
      message: "Password changed successfully",
    });
  }
);
