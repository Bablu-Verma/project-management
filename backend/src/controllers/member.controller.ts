import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { z } from "zod";
import { HTTPSTATUS } from "../config/http.config";
import {
  joinWorkspaceByInviteService,
  inviteByEmailService,
} from "../services/member.service";

export const joinWorkspaceController = asyncHandler(
  async (req: Request, res: Response) => {
    const inviteCode = z.string().parse(req.params.inviteCode);
    const userId = req.user?._id;

    const { workspaceId, role } = await joinWorkspaceByInviteService(
      userId,
      inviteCode
    );

    return res.status(HTTPSTATUS.OK).json({
      message: "Successfully joined the workspace",
      workspaceId,
      role,
    });
  }
);

export const inviteByEmailController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: "Unauthorized. Please log in.",
      });
    }

    const body = z
      .object({
        workspaceId: z.string().min(1),
        email: z.string().email("Invalid email address"),
      })
      .parse(req.body);

    await inviteByEmailService(userId, body.workspaceId, body.email);

    return res.status(HTTPSTATUS.OK).json({
      message: "Invitation sent successfully",
    });
  }
);
