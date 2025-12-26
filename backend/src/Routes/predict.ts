import express, { Request, Response } from "express";
import multer from "multer";
import cors from "cors";
import { exec } from "child_process";
import path from "path";

const router = express.Router();


// Enable CORS for frontend
router.use(cors());

// Configure Multer to store uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "../"); 
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// Route: Upload CSV

router.post("/predict", upload.single("file"), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const filePath = path.resolve(req.file.path);

  // Optional: Run Python script with the uploaded CSV
  exec(`backend\seizurePrediction.py ${filePath}`, (error, stdout, stderr) => {
    if (error) {
      console.error("Python error:", error);
      return res.status(500).json({ error: error.message });
    }

    res.json({
      message: "File uploaded successfully",
      filePath: filePath,
      script_stdout: stdout,
      script_stderr: stderr,
    });
  });
});

export default router;


