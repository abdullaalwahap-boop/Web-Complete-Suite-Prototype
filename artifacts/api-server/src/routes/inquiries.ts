import { Router, type IRouter } from "express";
import { db, inquiriesTable } from "@workspace/db";

const router: IRouter = Router();

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/inquiries", async (req, res) => {
  const { developerId, developerName, visitorName, visitorEmail, projectDescription } = req.body ?? {};

  if (
    typeof developerId !== "string" || !developerId.trim() ||
    typeof developerName !== "string" || !developerName.trim() ||
    typeof visitorName !== "string" || !visitorName.trim() ||
    typeof visitorEmail !== "string" || !isValidEmail(visitorEmail.trim()) ||
    typeof projectDescription !== "string" || projectDescription.trim().length < 20
  ) {
    res.status(400).json({ error: "Invalid request. All fields are required and project description must be at least 20 characters." });
    return;
  }

  const [inquiry] = await db
    .insert(inquiriesTable)
    .values({
      developerId: developerId.trim(),
      developerName: developerName.trim(),
      visitorName: visitorName.trim(),
      visitorEmail: visitorEmail.trim(),
      projectDescription: projectDescription.trim(),
    })
    .returning();

  res.status(201).json({ id: inquiry.id, createdAt: inquiry.createdAt });
});

export default router;
