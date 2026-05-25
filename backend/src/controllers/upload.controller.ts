import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { HTTPSTATUS } from "../config/http.config";
import { config } from "../config/app.config";

export const uploadImageController = asyncHandler(
  async (req: Request, res: Response) => {
    const file = req.file;

    if (!file) {
      return res.status(HTTPSTATUS.BAD_REQUEST).json({
        message: "No image file provided",
      });
    }

    if (!config.IMGBB_API_KEY) {
      return res.status(HTTPSTATUS.BAD_REQUEST).json({
        message: "Image upload is not configured. Please set IMGBB_API_KEY",
      });
    }

    try {
      const base64 = file.buffer.toString("base64");

      const params = new URLSearchParams();
      params.append("key", config.IMGBB_API_KEY);
      params.append("image", base64);

      const response = await fetch("https://api.imgbb.com/1/upload", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
      });

      const data = (await response.json()) as {
        success: boolean;
        data?: { url: string; display_url: string };
        error?: { message: string };
      };

      if (!data.success) {
        return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
          message: data.error?.message || "Failed to upload image",
        });
      }

      return res.status(HTTPSTATUS.OK).json({
        message: "Image uploaded successfully",
        url: data.data?.display_url || data.data?.url,
      });
    } catch (error) {
      return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
        message: "Failed to upload image",
      });
    }
  }
);
