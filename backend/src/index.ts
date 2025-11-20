/**
 * index.ts — Express Backend Entry Point
 *
 * Responsibilities:
 *  - Initialize Express server
 *  - Enable JSON parsing and CORS
 *  - Register API routes
 *  - Expose endpoints for intake forms (expands later)
 */

import express from "express";
import cors from "cors";
import intakeRoutes from "./routes/intake";

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173" })); // allow frontend
app.use(express.json());

// Routes
app.use("/api/intake", intakeRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
