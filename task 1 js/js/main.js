let employee1 = {
  name: "Ahmed",
  age: 25,
  jobTitle: "Front End Developer",
  isManager: false,
  address: {country:"Egypt", city:"Cairo"},
  skills: ["html", "css", "JavaScript", "git"],
  salary: [6000, 7000, 8000],
};

let employee2 = {
  name: "Mohamed",
  age: 28,
  jobTitle: "Back End Developer",
  isManager: true,
  address: {country:"Egypt", city:"Cairo"},
  skills: ["html", "css", "JavaScript", "git"],
  salary: [9000, 8000, 6200],
};

let employee3 = {
  name: "Omar",
  age: 29,
  jobTitle: "UI UX Design",
  isManager: true,
  address: {country:"Egypt", city:"Cairo"},
  skills: ["html", "css", "JavaScript", "git"],
  salary: [10000, 4000, 5000],
};



let allEmployees = [employee1, employee2, employee3];

console.log(allEmployees[0].name);
console.log(allEmployees[1].name);
console.log(allEmployees[2].name);

console.log("=".repeat(20));


console.log(allEmployees[0].jobTitle);
console.log(allEmployees[1].jobTitle);
console.log(allEmployees[2].jobTitle);


console.log("=".repeat(20));


console.log(allEmployees[0].isManager);
console.log(allEmployees[1].isManager);
console.log(allEmployees[2].isManager);


console.log("=".repeat(20));


console.log(allEmployees[0].skills.length);
console.log(allEmployees[1].skills.length);
console.log(allEmployees[2].skills.length);

console.log("=".repeat(20));


let totalAverage1 = allEmployees[0].salary[0] + allEmployees[0].salary[1] + allEmployees[0].salary[2]
console.log(totalAverage1 / allEmployees[0].salary.length);

console.log("=".repeat(20));


let totalAverage2 = allEmployees[1].salary[0] + allEmployees[1].salary[1] + allEmployees[1].salary[2]
console.log(totalAverage2 / allEmployees[1].salary.length);

console.log("=".repeat(20));

let totalAverage3 = allEmployees[2].salary[0] + allEmployees[2].salary[1] + allEmployees[2].salary[2]
console.log(totalAverage3 / allEmployees[2].salary.length);

console.log("=".repeat(20));

console.log(allEmployees[0].salary[0] + allEmployees[0].salary[1]);


console.log("=".repeat(20));



let totalCompanySalary = allEmployees
console.log(totalCompanySalary[0].salary[0] + totalCompanySalary[0].salary[1] + totalCompanySalary[0].salary[2] + totalCompanySalary[1].salary[0] + totalCompanySalary[1].salary[1] + totalCompanySalary[1].salary[2] + totalCompanySalary[2].salary[0] + totalCompanySalary[2].salary[1] + totalCompanySalary[2].salary[2]);


console.log("=".repeat(20));


console.log(typeof allEmployees[0].name);
console.log(typeof allEmployees[0].age);
console.log(typeof allEmployees[0].jobTitle);
console.log(typeof allEmployees[0].isManager);
console.log(typeof allEmployees[0].address);
console.log(typeof allEmployees[0].skills);
console.log(typeof allEmployees[0].salary);