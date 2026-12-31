const express = require('express');
const fs = require('fs');
const app = express();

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

// ===== Exercise 1 & 2: basic routes =====
app.get('/', (req, res) => {
  res.send('Hello! This is my first Express application. Made by Bikram Khasu');
});

app.get('/about', (req, res) => {
  res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', (req, res) => {
  res.send(req.params);
});

// ===== Exercise 3: JSON file =====
app.get('/GetStudents', (req, res) => {
  fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ status: false, message: 'Error reading Students.json' });
    res.status(200).json({
      status: true, statusCode: 200,
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl, requestMethod: req.method,
      studentData: JSON.parse(data)
    });
  });
});

app.get('/GetStudent/:id', (req, res) => {
  fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ status: false, message: 'Error reading Students.json' });
    const student = JSON.parse(data)['Student' + req.params.id];
    if (student) res.status(200).json(student);
    else res.status(404).json({ status: false, statusCode: 404, message: 'Student Not Found', requestUrl: req.originalUrl });
  });
});

// ===== Exercise 3: HTML form (POST) =====
app.get('/studentinfo', (req, res) => {
  res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', (req, res) => {
  res.send({
    status: true,
    message: 'Form Details',
    data: {
      name: req.body.firstName + ' ' + req.body.lastName,
      age: req.body.myAge,
      gender: 'Gender: ' + req.body.gender,
      qualification: 'Qualification: ' + req.body.Qual
    }
  });
});

// ===== MongoDB routes from the lab =====
app.get('/Showform', (req, res) => {
  res.sendFile('PersonForm.html', { root: __dirname });
});

app.post('/insertOne', async (req, res) => {
  try {
    const result = await insertOne(req.body.name, req.body.age, req.body.gender, req.body.salary);
    res.status(201).json({ status: true, message: 'Person inserted successfully', data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/persons', async (req, res) => {
  try {
    res.json(await findAll());
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// ===== ⭐ PORTFOLIO: 5 new REST APIs =====
app.get('/insertMany', async (req, res) => {
  try {
    const result = await insertMany();
    res.json({ status: true, message: 'Many persons inserted', data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/findFemalesOver30', async (req, res) => {
  try {
    res.json(await findFemalesOver30());
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/countDocuments', async (req, res) => {
  try {
    const result = await countDocuments();
    res.json({ totalPersons: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/updateMany', async (req, res) => {
  try {
    const result = await updateManyPersons();
    res.json({ status: true, message: 'All females salary set to 5555', result: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/deleteMany', async (req, res) => {
  try {
    const result = await deleteManyPersons();
    res.json({ status: true, message: 'Deleted everyone aged 45 or over', result: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// ===== Start server =====
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});