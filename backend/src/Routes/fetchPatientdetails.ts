import express from 'express';
import { Result } from '../models/result';

const router = express.Router();

/**
 * GET /api/patients
 * Fetch all patients
 */
router.get('/details', async (req, res) => {
  try {
    const patients = await Result.find();

    if (!patients || patients.length === 0) {
      return res.status(404).json({ message: "No patients found" });
    }

    // Format the response to match frontend expectations
    const formattedPatients = patients.map((p: any) => ({
      pid: p.pid || p._id,
      name: p.name,
      age: p.age,
      result: p.result,
    }));

    return res.status(200).json(formattedPatients);
  } catch (err) {
    console.error("Error fetching patients:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

/**
 * (Optional) POST /api/patients/fetchDetails
 * Fetch a single patient by ID (for detailed view)
 */
router.post('/fetchDetails', async (req, res) => {
  const { id } = req.body;

  try {
    const patient = await Result.findOne({ id });

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json({
      pid: patient.id || patient._id,
      name: patient.name,
      age: patient.age,
      result: patient.result,
    });
  } catch (err) {
    console.error("Error fetching patient details:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
