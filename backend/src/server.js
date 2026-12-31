import "dotenv/config";
import express from "express";

// Import routes
import portfolioRoutes from "./routes/portfolioRoute.js";
import projectRoutes from "./routes/projectRoute.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// API Routes
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/projects", projectRoutes);

// Default route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio API is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
