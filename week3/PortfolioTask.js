// 1. Your details
const fullName = "Bikram Khasu";
const studentID = "3088162";
const labGroup = "GROUP C GROUP 14";

console.log("Student Name: " + fullName);
console.log("Student ID: " + studentID);
console.log("Lab Group: " + labGroup);

// 2. Current date and time
const now = new Date();
console.log("Current Date and Time:");
console.log(now.toLocaleString());

// 3. Arrow function for favourite language
const showLanguage = (language) => {
  console.log("Favourite Programming Language: " + language);
};
showLanguage("JavaScript");

// 4. Verification number: add the last 4 digits of the student ID
const last4 = studentID.slice(-4);
let total = 0;
for (const digit of last4) {
  total = total + Number(digit);
}
console.log("Verification Number: " + total);