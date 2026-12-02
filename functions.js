//syntax of a function
function myFunction(){
    //code to execute
}
//global variables
let name = "Bryan";
let first_name ="John";
let last_name = "Doe";
let email = "johndoe@example.com";

//Function Hoisting
goodbyeUser(name);

function greetUsers (name){
    console.log(`Hello , ${name}`);
}

//call the function 
greetUsers(first_name);

function userAge (age){
    console.log(`I am ${age} years old.`);
}

userAge(23);

function getCourseName (course){
    console.log(`I am currently learning ${course} at Zindua School.`);
}

getCourseName("Software Engineering");

function contactUser(first_name, last_name , email){
    console.log(`Contact user ${first_name} ${last_name} at ${email}`);
}

contactUser(first_name,last_name,email);

//local scope variable declaration

// function calculateSum (a,b){
//     let sum = a + b;
//     console.log(`The sum of ${a} and ${b} is ${sum}`);
// }

//calculateSum(3,2);

//block scope
function checkAge(age){
    let message = "Age is not specified";
    if (age >= 18){
        let message = "You are an adult";
        console.log(message);
    }
    else {
        let message = "You are a minor";
        console.log(message);
    }
    console.log(message);
}

checkAge(17);

function getGrade (score){
    let grade = "You haven't provided the score";
    if (score >= 80){
        let grade = "A";
        console.log(`You got an ${grade}`);
    }
    else if ( score >= 70){
        let grade = "B";
        console.log(`You got a ${grade}`);
    }
    else if ( score >= 60){
        let grade = "C";
        console.log(`You got a ${grade}`);
    }
    else if ( score >= 50){
        let grade = "D";
        console.log(`You got a ${grade}`);
    }
    console.log(grade);
}

getGrade(63);

function goodbyeUser(name){
    console.log(`Goodbye ${name}`);
}

//recursive function 
function counter (count){
    console.log(count);
    if (count<5){
        counter(count+1); //recursive call
        console.log(`Count is less than 5, ${count}`);
    }
    else {
        console.log("Count ended successfully.");
    }
}

counter(3);

//arrow functions
//() =>{
//   code to be executed }

const userName = (name)=>{
    console.log(`Hello , ${name}`);
}
userName(name);

const getAge = (age) => {
     if (age >= 18){
        let message = "You are an adult";
        console.log(message);
    }
    else {
        let message = "You are a minor";
        console.log(message);
    }
}

getAge(34);

const getSum = (a,b) => {
    let sum = a + b;
    console.log(`The sum of ${a} and ${b} is ${sum}`);
}

getSum(2,3);