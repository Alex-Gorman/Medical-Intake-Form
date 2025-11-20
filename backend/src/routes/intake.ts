/**
 * POST /api/intake
 * Receives new patient intake form data from the frontend.
 * Later this route will:
 *  - Validate the input using Zod (optional)
 *  - Save the data to PostgreSQL (via Prisma)
 *  - Generate a PDF using Puppeteer
 */

import { Router } from "express";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const formData = req.body;
    console.log("Received intake form:", formData);

    // Placeholder response — PDF generation & DB saves coming soon
    return res.json({
      success: true,
      message: "Intake form received successfully",
      received: formData,
    });
  } catch (error) {
    console.error("Error in /api/intake:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

export default router;
