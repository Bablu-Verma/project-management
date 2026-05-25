import { Router } from "express";
import multer from "multer";
import { uploadImageController } from "../controllers/upload.controller";
import isAuthenticated from "../middlewares/isAuthenticated.middleware";

const uploadRoutes = Router();
const upload = multer({ storage: multer.memoryStorage() });

uploadRoutes.post(
  "/image",
  isAuthenticated,
  upload.single("image"),
  uploadImageController
);

export default uploadRoutes;
