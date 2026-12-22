let age1 = 20;
let name1 = "John";

let student1 = [{
    age: 20,
    name: "John",
    grade: "A"
}, {
    age: 22,
    name: "Jane",
    grade: "B"
}];

for (let i = 0; i < student1.length; i++) {
    console.log(student1[i].age);
    console.log(student1[i].name);
    console.log(student1[i].grade);
}

student1.push({
    age: 25,
    name: "Mike",
    grade: "C"
});

let score = 50;

function calculateGrade(score) {
    let grade = '';
    if (score >= 90) {
        grade = 'A';
    } else if (score >= 80) {
        grade = 'B';
    } else if (score >= 70) {
        grade = 'C';
    } else if (score >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }
    return grade;
}

let grade1 = calculateGrade(score);
console.log(`Score: ${score}, Grade: ${grade1}`);

let score2 = [85, 92, 78, 65, 90];
for (let i = 0; i < score2.length; i++) {
    console.log('Score', score2[i]);
}
score2.forEach((s) => {
    console.log('Score:', s);
});
score2 = score2.map((s) => {
    return s * 2;
});
console.log('Doubled Scores:', score2);