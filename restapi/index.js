const express = require('express');
const fs = require('fs');
const app = express();

// lets the server read form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// ===== Connect to MongoDB Atlas =====
const mongoose = require('mongoose');
const {
  insertOne, insertMany, findAll, findFemalesOver30,
  countDocuments, deleteManyPersons, updateManyPersons
} = require('./Week4Lab');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('MongoDB connection error:', err.message));

// Home route
app.get('/', (req, res) => {
  res.send('Hello! This is my first Express application. Made by Bikram Khasu');
});
app.get('/about', (req, res) => {
  res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', (req, res) => {
  res.send(req.params);
});
// Get ALL students from the JSON file
app.get('/GetStudents', (req, res) => {
  fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, message: 'Error reading Students.json' });
    }
    res.status(200).json({
      status: true,
      statusCode: 200,
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl,
      requestMethod: req.method,
      studentData: JSON.parse(data)
    });
  });
});

// Get ONE student by id
app.get('/GetStudent/:id', (req, res) => {
  fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, message: 'Error reading Students.json' });
    }
    const students = JSON.parse(data);
    const student = students['Student' + req.params.id];

    if (student) {
      res.status(200).json(student);
    } else {
      res.status(404).json({
        status: false,
        statusCode: 404,
        message: 'Student Not Found',
        requestUrl: req.originalUrl
      });
    }
  });
});
// Show the HTML form
app.get('/studentinfo', (req, res) => {
  res.sendFile('StudentInfo.html', { root: __dirname });
});

// Receive the form when Submit is clicked
app.post('/submit-data', (req, res) => {
  const name = req.body.firstName + ' ' + req.body.lastName;
  const age = req.body.myAge;
  const gender = 'Gender: ' + req.body.gender;
  const qual = 'Qualification: ' + req.body.Qual;

  res.send({
    status: true,
    message: 'Form Details',
    data: { name: name, age: age, gender: gender, qualification: qual }
  });
});
// Show the "Add Person" form
app.get('/Showform', (req, res) => {
  res.sendFile('PersonForm.html', { root: __dirname });
});

// Save the person from the form into MongoDB
app.post('/insertOne', async (req, res) => {
  try {
    const result = await insertOne(req.body.name, req.body.age, req.body.gender, req.body.salary);
    res.status(201).json({ status: true, message: 'Person inserted successfully', data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// Show ALL people from MongoDB
app.get('/persons', async (req, res) => {
  try {
    const result = await findAll();
    res.json(result);
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});