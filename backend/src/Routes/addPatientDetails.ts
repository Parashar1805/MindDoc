import express from "express";
import { Result } from "../models/result";

const router = express.Router();

/**
 * POST /api/patients/addPatient
 * If patient exists → update result
 * Else → create new patient
 */
router.post("/addPatient", async (req, res) => {
  const { pid, name, age, result } = req.body;

  if (!pid || !name || !age || !result) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const existingPatient = await Result.findOne({ pid });

    if (existingPatient) {
      
      existingPatient.result = result;
      existingPatient.name = name; // optional, if name can change
      existingPatient.age = age;   // optional
      await existingPatient.save();

      return res.status(200).json({
        message: "Patient result updated successfully",
        patient: existingPatient,
      });
    }
    const newPatient = new Result({
      pid,
      name,
      age,
      result,
    });

    await newPatient.save();

    return res.status(201).json({
      message: "New patient added successfully",
      patient: newPatient,
    });
  } catch (err) {
    console.error("Error adding/updating patient:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
