import express from "express";
import cors from "cors";
import { parseFile } from "./services/fileService.js";
import { processContacts } from "./services/automationService.js";
import db from "./db/sqlite.js";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

// Auto-read HR file from local folder
app.post("/load-file", async (req, res) => {
  try {
    const hrDir = path.join(process.cwd(), "", "hr_contact");
    const files = fs.readdirSync(hrDir).filter(f => f.endsWith(".xlsx") || f.endsWith(".csv"));

    if (files.length === 0) {
      return res.status(400).json({ error: "No HR contact file found in /backend/hr_contact" });
    }

    const filePath = path.join(hrDir, files[0]); // take the first file
    const contacts = await parseFile(filePath);
    await db.insertContacts(contacts);

    res.json({ message: "File loaded successfully", file: files[0], count: contacts.length });
  } catch (err) {
    console.error("❌ File load error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Run automation pipeline
app.post("/run", async (req, res) => {
  try {
    const result = await processContacts();
    res.json({ message: "Automation complete", result });
  } catch (err) {
    console.error("❌ Automation Error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("🚀 Backend running at http://localhost:3000"));
