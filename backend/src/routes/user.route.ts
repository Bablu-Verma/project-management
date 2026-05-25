import { Router } from "express";
import {
  getCurrentUserController,
  updateProfileController,
  changePasswordController,
} from "../controllers/user.controller";
import isAuthenticated from "../middlewares/isAuthenticated.middleware";

const userRoutes = Router();

userRoutes.get("/current", getCurrentUserController);
userRoutes.put("/update-profile", isAuthenticated, updateProfileController);
userRoutes.put("/change-password", isAuthenticated, changePasswordController);

export default userRoutes;
