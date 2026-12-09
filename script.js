// console.log("Hello World!");
// console.log("This is a sample Javascript file");
// console.log("You can add here more functionality as needed.");
// let name="John Doe";
// console.log("My name is " + name + ".");

// let sovereign_cut=2500;
// let discount= 0.1;
// let final_price=sovereign_cut-(sovereign_cut*discount);

// console.log("The final price is " + final_price + "KES");

//call back function => a function passed inside another function .


// Javascript Event Listeners

const button = document.getElementById("clear-btn");
const message = document.getElementById("message");

// button.addEventListener("click", function (){
//   message.textContent = "You clicked the button."
// })

const clickBtn = document.getElementById("click-btn");
const display = document.getElementById("welcome");


  const displayName = () => {
  const name = "Bryan";
  let results = ""
  for (let i = 0 ; i < 5 ; i++){
      results = `${results}Welcome ${name} to Javascript Event Listeners.`
  }
  display.textContent = results.trim();
}
// clickBtn.addEventListener("click", function(){displayName()});  similar to the below code.
//clickBtn.addEventListener("click", () => {displayName()});


const username = document.getElementById("username");
const greeting = document.getElementById("greeting");

// username.addEventListener("input",() => {
//   greeting.textContent = `Hello , ${username.value}`  //value method picks the user's input
// });



const STORAGE_KEY = "registeredUsers";
const form = document.getElementById("registrationForm");
const result = document.getElementById("result");
const userList = document.getElementById("userList");
const clearBtn = document.getElementById("clearStorage");


const getUsers = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

const renderUsers = () => {
  const users = getUsers();
  userList.innerHTML = "";

  if (users.length === 0 ) {
    userList.innerHTML = `<li class="empty-message">No registered users yet.</li>`
    return ;
  }
  users.forEach( (user) => {
    const li = document.createElement("li");
    li.textContent = ` ${user.email} - ${user.gender} , ${user.gender}, ${user.dob}`
    userList.appendChild(li);
  });
}
const savedName = localStorage.getItem("username");
if (savedName) {
  greetings.textContent = `Welcome back, ${savedName}!`

}



// const form = document.getElementById("registrationForm");
// const result = document.getElementById("result");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const dob = document.getElementById("dob").value;
            const gender = document.getElementById("gender").value;
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                result.className = "error";
                result.textContent = "Passwords do not match.";
                return;
            }
            const users = getUsers();
            if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
                result.className = "error";
                result.textContent = "A user with this email is already registered.";
                return;
            }
            saveButton.addEventListener("click", () => {
            const name = username.value.trim();

            if (name === "") {
              greetings.textContent = "Please enter your name";
              return;
            }
            localStorage.setItem("username", name);
            greetings.textContent = `Welcome back, ${name}`;
          })

          clear.addEventListener("click", () => {
            localStorage.removeItem("username");

            greetings.textContent = "Your name has been removed";
            username.value = "";
          })


            const newUser = { name, email, phone, dob, gender };
            users.push(newUser);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(users));


            result.className = "success";
            result.textContent = `Welcome, ${name}!\nEmail: ${email}\nPhone: ${phone}\nDOB: ${dob}\nGender: ${gender}`;

            form.reset();
            renderUsers();
        });

        clearBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        result.textContent = "";
        renderUsers();
        })
        renderUsers();

let name ="John";
let county="Nairobi";
let country ="Kenya";

console.log("My name is "+ name + "." + " I live in  " + county+ " county, " + country );

let person="Jane";
let subject="English";

console.log("I am " +person+ " and I teach " +subject+ " subject.")

let course;
course="Software Engineering";

console.log("I love " +course);

//came case

let myVeryLongVariable="John Lobos";

//Pascal case

let MyName= "Wambua";

//snake case

let user_name="Kwetu bonje";

//DOM
// const btn = document.getElementById("start-btn");

// btn.addEventListener("click", function(e){
//     e.preventDefault();
//     alert("Button Clicked!");
// })

const startBtn = document.getElementById("start-btn");
const resultsList = document.getElementById("results");

    function runNumberLoop() {
      resultsList.innerHTML = "";

      while (true) {
        const input = prompt("Enter a number (or type 'exit' to stop):");

        if (input === null || input.trim().toLowerCase() === "exit") {
          console.log("Exiting the loop.");
          alert("Exiting the loop.");
          break;
        }

        const trimmed = input.trim();
        const number = Number(trimmed);

        if (trimmed === "" || Number.isNaN(number)) {
          alert("That wasn't a valid number. Try again.");
          continue;
        }

        console.log(`You entered: ${number}`);
        alert(`You entered: ${number}`);

        const item = document.createElement("li");
        item.textContent = number;
        resultsList.appendChild(item);
      }
    }

    //startBtn.addEventListener("click", runNumberLoop);