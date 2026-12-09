const myArray = [4,5,6,7 , true , NaN, {"name": "Wambua"}];

const fruits = ["apple", "banana" , "mango"];

console.log(fruits[2]); //accessing a value in an array
console.log(myArray.length);
console.log(myArray[myArray.length-1]); //last item in the array
console.log(fruits.at(-1));
console.log(fruits[8]);

//mutation in arrays
fruits[2] = "melon"; //replacing
console.log(fruits); 

//adding
fruits.push("guava");
console.log(fruits); 

//remove last index
fruits.pop();
console.log(fruits); 

//remove first index
fruits.shift();
console.log(fruits); 

//returns
fruits.unshift("apple");
console.log(fruits)

//slicing
const nums = [10,20,30,40,50]
const middle = nums.slice(1,4)
console.log(middle);
console.log(nums);

nums.forEach((num) => {
    console.log(num);
})

//splice
const removed = nums.splice(1,2)
console.log(removed);
console.log(nums);

const myObj = {
    "name" : "Wambua",
    "email" : "@example.com",
    "gender" : "Male",
    "password" : "my-uniquepassword",
    "age" : 25
 }
 
const prices = [1200, 450, 3200, 80, 650];

const products = [
  { id: 1, name: "Notebook", price: 120, category: "stationery", inStock: true },
  { id: 2, name: "Backpack", price: 2500, category: "bags", inStock: true },
  { id: 3, name: "Pen pack", price: 200, category: "stationery", inStock: false },
  { id: 4, name: "Water bottle", price: 800, category: "accessories", inStock: true },
  { id: 5, name: "Laptop sleeve", price: 1800, category: "bags", inStock: true },
];

prices.forEach((price, index) =>{
    console.log(`Item ${index} KES ${price}`)
})

// const doubled = [];
// for (let i = 0 ; i < prices.length ; i++){
//     doubled.push (prices[i]*2)
// }
// console.log(doubled);

const doubled = prices.map( p => p*2 );
console.log(doubled);



const above500 = prices.filter(p => p >=500);
console.log(above500);

const productNames = products.map(product => product.name);
console.log(productNames);

const available = products.filter( product => product.inStock);
console.log(available);

const total = prices.reduce((total, p) => total + p , 0 );
console.log(total);

const totalInStock = products
.filter(product => product.inStock)
.map(product => product.price)
.reduce((sum ,price) => sum + price, 0)
console.log(totalInStock);


//Objects
const student = {
    name : "Wambua",
    age : 23, 
    course : "Software Engineering" ,
    isEnrolled : true
}
console.log(student.name);   //<--- dot notation  || // console.log(student["name"]); --> bracket notation

//remove a key from the object
delete student.isEnrolled ;

const school = {
    name : "Zindua Coding School",
    location : {
        city : "Nairobi",
        country : "Kenya",
        county : "Nairobi",
        place : "Parklands Plaza , Chiromo Lane, Westlands."
    },
    courses : [
        "Web development" , 
        "Javascript Programming" , 
        "React" , 
        "Python" ,
         "Django"
        ],
        students : [
            {name:"Bryan", score: 87},
            {name:"Irene", score : 86}
        ]
}

console.log(school.location.city);
console.log(school.courses[3]);
console.log(school.address?.street); //optional chaining


//Number() ParseInt()  

//String()
 
//connversion
let s = 5;
let number = String(s);
console.log(typeof number);

//coercion
let x = 5;
let d = "4";
let sum = x + d ;
console.log(sum);
console.log(typeof sum);
