import express from "express";

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../controllers/projectController.js";

const router = express.Router();

// GET all projects
router.get("/", getProjects);

// CREATE a new project
router.post("/", createProject);

// UPDATE an existing project
router.put("/:id", updateProject);

// DELETE an existing project
router.delete("/:id", deleteProject);

export default router;