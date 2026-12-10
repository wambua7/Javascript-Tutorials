// strings
let greeting="Hello World!";
let message="Welcome to Javascript Programming";
let age='42';

console.log(greeting + " " + message);
console.log(age);
console.log(typeof age);
console.log(typeof message);

//number
let num=26;
let price=45.90;

console.log(typeof num);
console.log(typeof price);

//boolean
let isStudent = true;
let isGraduated = false;
console.log(typeof isGraduated);

//undefined
let name;
console.log(typeof name);

//null

let emptyValue=null;
console.log(typeof emptyValue);


//filter
scores = [50,80,65,90,30,75,50,87,76,40]

const passed = scores.filter( (score) => {
    return score >= 75;
});
console.log(passed);