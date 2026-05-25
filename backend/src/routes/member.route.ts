import { Router } from "express";
import {
  joinWorkspaceController,
  inviteByEmailController,
} from "../controllers/member.controller";

const memberRoutes = Router();

memberRoutes.post("/workspace/:inviteCode/join", joinWorkspaceController);
memberRoutes.post("/invite-by-email", inviteByEmailController);

export default memberRoutes;
