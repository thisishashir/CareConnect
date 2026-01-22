import express from "express";
import {
  getCaregivers,
  getCaregiverById,
  createCaregiver
} from "../controllers/caregivers.controller.js";

const router = express.Router();

router.get("/", getCaregivers);
router.get("/:id", getCaregiverById);
router.post("/", createCaregiver);

export default router;
