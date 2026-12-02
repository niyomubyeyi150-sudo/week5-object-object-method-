// 1. Create a profile object for yourself: name, age, city, skills (array), social (nested object with github and linkedin), and a method introduce() that returns a sentence using this.

const profile ={
    name:"Nadine",
    age:22,
    city:"Kigali",
    skills:["HTML","CSS","Javascript"],
    social:{
        github:"niyomubyeyi150-sudo",
        linkedin:"linkedin.com/in/nadine-niyomubyeyi-910b793b1"
    },

    introduce(){
        return `My name is ${this.name} , I am ${this.age} year old and I live in ${this . city}`
    },

};
console.log(profile.introduce());

// 2. Add a phone property, update your age, delete linkedin.
profile.phone="0788888888";
profile.age=23;
delete  profile.social.linkedin;
console.log("========2========");
console.log(profile);

// 3. Print every key and value with Object.entries.
console.log("========3========");
for (const [key, value] of Object.entries(profile)) {
  console.log(`${key}:`, value);
}

// 4. Read a property using a variable key.
console.log("========4========");
console.log(profile["name"]);

// Array of objects
 const cohort =[
    { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
    { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
    { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
    { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" }
 ];

 // 5. Write getAverage(student) using Object.values.
    function getAverage(student) {
        const scores = Object.values(student.scores);
        const total = scores.reduce((acc, score) => acc + score, 0);
        return total / scores.length;
    }
    console.log("========5========");
    console.log( "Aline:",getAverage(cohort[0]));
    console.log( "Eric:",getAverage(cohort[1]));
    console.log( "Grace:",getAverage(cohort[2]));
    console.log( "Jean:",getAverage(cohort[3]));

    // 6. Create a new array where each student has an added average property — without mutating cohort.
    const cohortWithAverage = cohort.map(student => ({
        ...student,
        average: getAverage(student)
    }));
    console.log("========6========");
    console.log(cohortWithAverage);

    // 7. Find the top student.
    const topStudent = cohortWithAverage.reduce((top, student) => {
        return student.average > top.average ? student : top;
    }, cohortWithAverage[0]);
    console.log("========7========");
    console.log(topStudent);

    // 8. Group students by city (reduce or Object.groupBy).
    const studentsByCity = cohortWithAverage.reduce((groups, student) => {
        const city = student.city;
        if (!groups[city]) {
            groups[city] = [];
        }
        groups[city].push(student);
        return groups;
    }, {});
    console.log("========8========");
    console.log(studentsByCity);

//    9. Build a lookup object { 1: "Aline", 2: "Eric", ... } with Object.fromEntries.
const lookup = Object.fromEntries(cohort.map(student => [student.id, student.name]));
console.log("========9========");
console.log(lookup);
 // References 
 // 10. Demonstrate the reference bug: copy cohort[0] with =, change its city, show the original changed.
let studentCopy = cohort[0];
studentCopy.city = "Gitarama";
console.log("========10========");
console.log("Original:", cohort[0].city);
console.log("Copy:", studentCopy.city);

// 11. Fix it with spread. Then show that scores is still shared (shallow copy).
let studentCopyFixed = { ...cohort[0] };
console.log("========11========");
console.log("Original:", cohort[0].city);
console.log("Fixed Copy:", studentCopyFixed.city);

//12. Fix it with structuredClone and prove the original is unchanged.
let studentCopyStructured = structuredClone(cohort[0]);
studentCopyStructured.city = "Gitarama";
console.log("========12========");
console.log("Original:", cohort[0].city);
console.log("Structured Clone:", studentCopyStructured.city);

// 13. Write updateScore(student, subject, value) that returns a new student with the new score, leaving the original untouched.
function updateScore(student, subject, value) {
    return {
        ...student,
        scores: {
            ...student.scores,
            [subject]: value
        }
    };
}
console.log("========13========");
const updatedStudent = updateScore(cohort[0], "html", 100);
console.log("Original:", cohort[0].scores.html);
console.log("Updated:", updatedStudent.scores.html);