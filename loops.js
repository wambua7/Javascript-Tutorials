// for (initialization;condition;increment){
//     output
// }

for (let num = 0 ; num < 10 ; num ++ ){
    console.log(num)
}

let chairs=0;
let checkAvailable=true;

for (let i = 0 ; i < 5 ; i++){
    if(checkAvailable){
        chairs++;
        console.log("The available chairs are " +chairs);
    }
}

//interpolation of variables in a string using template literals

let name="Wambua";
let age= 22;

console.log(`My name is ${name} and I am ${age} years old.`)


//while (condition){ 
// output }

let savings=0;
let weeks =0;

while (savings<1000){
    savings +=50;
    weeks++;
}
console.log(`After ${weeks} weeks, I have saved ${savings} KES.`);


let number=1;
while (number<=10){
    console.log(`Number: ${number}`)
    number++;
}

//do  while
let x = 0;
do {
    console.log("You are a star");
}
while (x>5);

