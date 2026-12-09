const card = document.getElementById("container");
const button = document.getElementById("btn");
const link = document.getElementById("link");
const userInput = document.getElementById("name");
const form = document.getElementById("form");
const mmessage = document.getElementById("para");

// card.addEventListener("click", (event) => {
//     console.log("Target:", event.target);
//     console.log("Current Target:", event.currentTarget);
// })

// button.addEventListener("click", (event) => {
//     event.stopPropagation();
//     console.log("Target:",event.target)
//     console.log("Current Target:",event.currentTarget);
// })

//event capturing
card.addEventListener("click", () => {
    console.log("This was our card capturing");
},
true)

button.addEventListener("click", () => {
    console.log("Button Clicked!")
})

card.addEventListener("click", () => {
    console.log("Card Bubbling");
})

link.addEventListener("click", (event) => {
        event.preventDefault();
        console.log("Navigation disabled")
})

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const studentName = userInput.value.trim();

    if (studentName === ""){
        mmessage.textContent = "Please enter your name ..";
        return ;
    }
    mmessage.textContent = `Welcome back ${studentName}`
})