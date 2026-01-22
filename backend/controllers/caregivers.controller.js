import db from "../config/db.js";

export const getCaregivers = async (req, res) => {
  const [rows] = await db.query("SELECT * FROM caregivers");
  res.json(rows);
};

export const getCaregiverById = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM caregivers WHERE id = ?",
    [req.params.id]
  );

  if (!rows.length) {
    return res.status(404).json({ message: "Caregiver not found" });
  }

  res.json(rows[0]);
};

export const createCaregiver = async (req, res) => {
  const {
    name,
    qualification,
    experience,
    languages,
    specializations
  } = req.body;

  await db.query(
    `INSERT INTO caregivers 
     (name, qualification, experience, languages, specializations)
     VALUES (?, ?, ?, ?, ?)`,
    [name, qualification, experience, languages, specializations]
  );

  res.status(201).json({ message: "Caregiver created" });
};
