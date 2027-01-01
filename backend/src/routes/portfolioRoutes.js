import express from "express";
import { getPortfolio } from "../controllers/portfolioController.js";

const router = express.Router();

// get portfolio information
router.get("/", getPortfolio);

export default router;
