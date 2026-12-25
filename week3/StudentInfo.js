const dateofBirth = "12/12/1980";

const getStudentName = () => {
  return "Bikram Khasu";
};

const getCampusName = () => {
  return "UEL Campus";
};

// exporting functions & variable so other files can use them
exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateofBirth;

// exporting a function with a parameter
exports.Studentgrade = (marks) => {
  if (marks > 50 && marks < 70) return "B grade";
  else return "A grade";
};