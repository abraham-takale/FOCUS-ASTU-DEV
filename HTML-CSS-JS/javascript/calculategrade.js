const students = [
  { name: "hana", score: 90, track: "Frontend" },
  { name: "abdi", score: 72, track: "backend" },
  { name: "sara", score: 85, track: "frontend" },
  { name: "johon", score: 59, track: "fullstack" },
];

function calculateGrade(score) {
  if (score >= 90 && score <= 100) {
    return "A";
  } else if (score >= 80 && score < 90) {
    return "B";
  } else if (score >= 70 && score < 80) {
    return "C";
  } else if (score >= 60 && score < 70) {
    return "D";
  } else if (score >= 0 && score < 60) {
    return "F";
  } else {
    return "Invalid mark";
  }
}

students.forEach(function (student) {
  console.log(
    student.name +
      " - " +
      student.score +
      " - " +
      calculateGrade(student.score),
  );
});
