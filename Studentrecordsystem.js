// ======================================================
// Student Record System Initial Data
// ======================================================

const student1 = {
    name: "Karthik Rajeev",
    rollNo: 201,
    age: 21,
    marks: 98,
    department: "Computer Science",
    isActive: true
};

const student2 = {
    name: "Levin Thomas",
    rollNo: 202,
    age: 20,
    marks: 75,
    department: "Electrical Engineering",
    isActive: true
};

const student3 = {
    name: "Rohith Pagadala",
    rollNo: 203,
    age: 19,
    marks: 38,
    department: "Mechanical Engineering",
    isActive: true
};

const student4 = {
    name: "Rineeth SE",
    rollNo: 204,
    age: 19,
    marks: 96,
    department: "Robotics and Automation",
    isActive: true
};

console.log("\n==========================================================");
console.log("TASK 1 - Welcome Message");
console.log("==========================================================");
console.log("Welcome to the CHRIST University Student Record System (SRS)!\n");

console.log("==========================================================");
console.log("TASK 2 - Declare and Update Variables");
console.log("==========================================================");
let systemName = "CHRIST University Kengeri Campus Student Record System";
let totalStudents = 4;

console.log("System Name:", systemName);
console.log("Total Students initially:", totalStudents);

totalStudents = 100;
console.log("Updated Total Students:", totalStudents, "\n");

console.log("==========================================================");
console.log("TASK 3 - Identify Datatypes");
console.log("==========================================================");
let studentAge = student1.age;
let studentName = student1.name;
let isStudentActive = student1.isActive;
console.log("Variable 'studentAge' value is:", studentAge, "| Datatype:", typeof studentAge);
console.log("Variable 'studentName' value is:", studentName, "| Datatype:", typeof studentName);
console.log("Variable 'isStudentActive' value is:", isStudentActive, "| Datatype:", typeof isStudentActive, "\n");


console.log("==========================================================");
console.log("TASK 4 - Perform a Calculation");
console.log("==========================================================");
let m1 = student1.marks;
let m2 = student2.marks;
let m3 = student3.marks;

let averageMarks = (m1 + m2 + m3) / 3;

console.log("Marks of", student1.name, ":", m1);
console.log("Marks of", student2.name, ":", m2);
console.log("Marks of", student3.name, ":", m3);
console.log("Average marks of these 3 students:", averageMarks, "\n");



console.log("==========================================================");
console.log("TASK 5 - Classify a Record");
console.log("==========================================================");
console.log("Evaluating record for:", student1.name);
console.log("Marks obtained:", student1.marks);

if (student1.marks >= 40) {
    console.log("Result: Pass\n");
} else {
    console.log("Result: Fail\n");
}


console.log("==========================================================");
console.log("TASK 6 - Iterate Over Records");
console.log("==========================================================");
const studentsArray = [student1, student2, student3, student4];

for (const student of studentsArray) {
    console.log(
        "Name:", student.name,
        "| Roll No:", student.rollNo,
        "| Dept:", student.department,
        "| Marks:", student.marks
    );
}
console.log("");


console.log("==========================================================");
console.log("TASK 7 - Skip or Stop Early");
console.log("==========================================================");

for (const student of studentsArray) {
    if (student.marks < 40) {
        console.log("--> Skipping student:", student.name, "because marks (" + student.marks + ") are below 40.");
        continue;
    }

    console.log("Processing record for:", student.name, "with marks:", student.marks);

    if (student.marks >= 95) {
        console.log("--> Stopping loop: Found a top scorer (" + student.name + ") with marks >= 95!");
        break;
    }
}
console.log("");



console.log("==========================================================");
console.log("TASK 8 - Add & Find");
console.log("==========================================================");
const newStudent = {
    name: "Adi Sankar",
    rollNo: 205,
    age: 20,
    marks: 39,
    department: " Information Technology",
    isActive: true
};
studentsArray.push(newStudent);
console.log("Added new student:", newStudent.name);

let highestStudent = studentsArray[0];

for (let i = 1; i < studentsArray.length; i++) {
    if (studentsArray[i].marks > highestStudent.marks) {
        highestStudent = studentsArray[i];
    }
}

console.log("\nHighest Marks Student");
console.log("Name:", highestStudent.name);
console.log("Marks:", highestStudent.marks, "\n");


console.log("==========================================================");
console.log("TASK 9 - Remove & Sort");
console.log("==========================================================");
const removedStudent = studentsArray.shift();
console.log("Removed the first student.");
console.log("Removed Student Name:", removedStudent.name, "\n");

studentsArray.sort((a, b) => b.marks - a.marks);

console.log("Remaining students sorted by marks (Descending order):");
for (const student of studentsArray) {
    console.log(student.name, "-", student.marks, "marks");
}
console.log("");


console.log("==========================================================");
console.log("TASK 10 - Create and Print an Object");
console.log("==========================================================");
const separateStudent = {
    firstName: "Karthik",
    lastName: "Rajeev",
    enrollmentYear: 2023,
    gpa: 3.75,
    isInternational: false
};

console.log("Student First Name:", separateStudent.firstName);
console.log("Student Last Name:", separateStudent.lastName);
console.log("Enrollment Year:", separateStudent.enrollmentYear);
console.log("GPA Score:", separateStudent.gpa);
console.log("Is International Student?", separateStudent.isInternational);
console.log("\n==========================================================");
console.log("End of Program");
console.log("==========================================================");