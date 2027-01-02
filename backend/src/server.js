import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import portfolioRoutes from "./routes/portfolioRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import connectDB from "./config/db.js";

const app = express();

app.use(cors());

dotenv.config();

const PORT = process.env.PORT || 5000;

// Middlewares
app.use(express.json());

// default route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Anits Portfolio",
  });
});

// Routes
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/admin", adminRoutes);

// Run the server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed MongoDB Connection:", error.message);
    process.exit(1);
  }
};
startServer();
