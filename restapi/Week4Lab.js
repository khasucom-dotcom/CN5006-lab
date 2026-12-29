const mongoose = require('mongoose');

// The SHAPE of a person record (a "schema")
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});

// The MODEL: connects the schema to the 'personCollection' collection
const Person = mongoose.model('Person', PersonSchema, 'personCollection');

// 1. Insert ONE person (from the form)
async function insertOne(name, age, gender, salary) {
  const doc = new Person({ name, age, gender, salary });
  return await doc.save();
}

// 2. Insert MANY people at once
async function insertMany() {
  const manypersons = [
    { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
    { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
    { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
    { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
  ];
  return await Person.insertMany(manypersons);
}

// 3. Find ALL people (sorted by salary)
async function findAll() {
  return await Person.find({}).sort({ salary: 1 }).select('name salary age gender').limit(100);
}

// 4. Find females aged 30 or above
async function findFemalesOver30() {
  return await Person.find({ gender: 'Female', age: { $gte: 30 } })
    .sort({ salary: 1 })
    .select('name salary age gender');
}

// 5. Count all people
async function countDocuments() {
  return await Person.countDocuments();
}

// 6. Delete everyone aged 45 or above
async function deleteManyPersons() {
  return await Person.deleteMany({ age: { $gte: 45 } });
}

// 7. Set every female's salary to 5555
async function updateManyPersons() {
  return await Person.updateMany({ gender: 'Female' }, { salary: 5555 });
}

// Share all 7 functions with other files
module.exports = {
  insertOne, insertMany, findAll, findFemalesOver30,
  countDocuments, deleteManyPersons, updateManyPersons
};