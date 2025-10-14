// Step 1: Provided array of student objects
const students = [
{ name: 'Alice', score: 85 },
{ name: 'Bob', score: 59 },
{ name: 'Charlie', score: 92 },
{ name: 'Dana', score: 48 },
{ name: 'Eve', score: 76 },
];

// Step 2: Use .filter() to find students who passed
const passingStudents = students.filter((student) => {
return student.score >= 60;
});

// Step 3: Log the passing students
console.log(passingStudents);
