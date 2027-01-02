const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB (password comes from .env, not written here)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err.message));

// Schema + Model (same collection as before)
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});
const Person = mongoose.model("Person", PersonSchema, "personCollection");

// INSERT ONE
app.post("/api/persons", async (req, res) => {
  try {
    const person = new Person(req.body);
    res.status(201).json(await person.save());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// FIND ALL
app.get("/api/persons", async (req, res) => {
  try {
    const persons = await Person.find({}).sort({ salary: 1 }).select("name age salary gender");
    res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ⭐ COUNT DOCUMENTS (used by the portfolio component)
app.get("/api/persons/count", async (req, res) => {
  try {
    const count = await Person.countDocuments();
    res.status(200).json({ totalDocuments: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE salary by gender
app.put("/api/persons/update-salary", async (req, res) => {
  try {
    const result = await Person.updateMany({ gender: req.body.gender }, { salary: req.body.salary });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));