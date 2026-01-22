import express from "express";
import { dashboardStats } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/dashboard", dashboardStats);

export default router;
