//assignment operators
const age=16;
let admissionManager = "John Doe";

console.log(admissionManager);

//comparison operators
//strict operator (===)
console.log(age===16);

//loose operator
console.log(age=='16');

//less than
console.log(age<20);

//greater than
console.log(age>100);

//not equal
console.log(age !==20);

//greater than or equal to
console.log(age>=17);

//less than or equal to
console.log(age<=16);

const budget=1000;
const item_price=500;
const isAffordable = budget <=item_price;

//Logical Operators
//And operator (&&)
const day="Sunday";
const hour = 10;
const isOpen = day !== "sunday" && hour >=9 && hour <=17;
console.log("Is the barbershop open? " +isOpen);

let marks = 50;
let grade = 80;
let pass= marks >= 50 && grade >= 80;
console.log(pass + "." + " The student scored a straight A." )

//Or (||)

let person = "Bryan Wambua";
let votingAge = 18;
let decision = age > votingAge || person === "Bryan Wambua" ;
console.log (decision + person + "  is eligible to vote"); 


//Arithmetic operations
let num =8;
let num2=2;
let num3=4;
console.log(num+num2);
console.log(num-num2);
console.log(num/num2);
console.log(num*num2);
console.log(num%num2);
console.log(num2++);
console.log(num2--);
console.log(num3**num3);