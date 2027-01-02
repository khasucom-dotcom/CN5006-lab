const mongoose = require('mongoose');

// ===== SCHEMA ( PORTFOLIO: added "city") =====
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number,
  city: String          // 
});

const Person = mongoose.model('Person', PersonSchema, 'personCollection');

// ===== Task 1: insert one =====
async function insertOne() {
  const doc1 = new Person({ name: 'Bikram Khasu', age: 22, gender: 'Male', salary: 4500 });
  const saved = await doc1.save();
  console.log('\n--- Task 1: One document inserted ---');
  console.log(saved);
}

// ===== Task 2: insert many =====
async function insertMany() {
  const result = await Person.insertMany([
    { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
    { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
    { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
    { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
  ]);
  console.log('\n--- Task 2: Many documents inserted:', result.length, '---');
}

// ===== Task 3: find all =====
async function findAll() {
  const docs = await Person.find({}).sort({ salary: 1 }).select('name salary age').limit(100);
  console.log('\n--- Task 3: All documents (sorted by salary) ---');
  docs.forEach(doc => console.log(doc.age, doc.name, doc.salary));
}

// ===== Task 4: females aged 30+ =====
async function findFemalesOver30() {
  const givenAge = 30;
  const docs = await Person.find({ gender: 'Female', age: { $gte: givenAge } })
    .sort({ salary: 1 }).select('name salary age').limit(10);
  console.log(`\n--- Task 4: Females aged ${givenAge} or above ---`);
  docs.forEach(doc => console.log(doc.age, doc.name, doc.salary));
}

// ===== Task 5: count =====
async function countDocuments() {
  const count = await Person.countDocuments();
  console.log('\n--- Task 5: Total Documents Count:', count, '---');
}

// ===== Task 6: delete age 45+ =====
async function deleteManyPersons() {
  const result = await Person.deleteMany({ age: { $gte: 45 } });
  console.log('\n--- Task 6: Deleted documents:', result.deletedCount, '---');
}

// ===== Task 7: update females' salary =====
async function updateManyPersons() {
  const result = await Person.updateMany({ gender: 'Female' }, { salary: 5555 });
  console.log('\n--- Task 7: Updated documents:', result.modifiedCount, '---');
}

// =====  PORTFOLIO: insert 3 people WITH a city =====
async function insertWithCity() {
  const result = await Person.insertMany([
    { name: 'Aarav Shah', age: 29, gender: 'Male', salary: 4200, city: 'London' },
    { name: 'Sophie Brown', age: 34, gender: 'Female', salary: 5100, city: 'Birmingham' },
    { name: 'Priya Patel', age: 26, gender: 'Female', salary: 3900, city: 'London' }
  ]);
  console.log('\n--- PORTFOLIO: Inserted', result.length, 'people with a city ---');
  result.forEach(doc => console.log(doc.name, '-', doc.city));
}

// =====  PORTFOLIO: find people from ONE city =====
async function findByCity(cityName) {
  const docs = await Person.find({ city: cityName }).select('name age city');
  console.log(`\n--- PORTFOLIO: People from ${cityName} (${docs.length} found) ---`);
  docs.forEach(doc => console.log(doc.name, doc.age, doc.city));
}

// ===== MAIN: run everything in order =====
async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await insertOne();
    await insertMany();
    await findAll();
    await findFemalesOver30();
    await countDocuments();
    await deleteManyPersons();
    await updateManyPersons();

    await insertWithCity();        // ⭐ portfolio
    await findByCity('London');    // ⭐ portfolio
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.connection.close();
    console.log('\nConnection closed');
  }
}

main();