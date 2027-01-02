import express from "express";
import { protect } from "../middlewares/authMiddleware.js";

import {
  //   createAdmin,
  getAdminProfile,
  loginAdmin,
} from "../controllers/adminController.js";

const router = express.Router();

// router.post("/create", createAdmin);
router.post("/login", loginAdmin);
router.get("/profile", protect, getAdminProfile);

export default router;
