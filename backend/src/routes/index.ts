import { Router } from "express";
import githubRoutes from "../modules/github/github.routes.js";

const router = Router();

router.use("/github", githubRoutes);

export default router;
