
//DOM - Document Object Model - Tree
const title = document.getElementById("shop-title");
const info = document.getElementsByClassName("info");
const myPara = document.getElementsByTagName('p');
const paragragh = document.createElement('p');
const container =document.getElementById("container");
const message = document.getElementById("message");
const listItem = document.createElement('li');
const items = document.getElementById("lists");
const complete = document.getElementById("done");
const finished = document.getElementById("complete");
const profile = document.getElementById("profile");

title.style.fontFamily = "Aria";
title.style.color =  "red";



for (let i = 0; i < info.length ; i++){
    info[i].addEventListener("click" , () => {
        info[i].style.color = "blue"
        info[i].style.fontFamily = "sans-serif"
        info[i].textContent = "Welcome to Dom Manipulation"
    })
};

info[1].textContent = "This is a changed text!";



console.log(myPara.length);

for (let i = 0 ; i < myPara.length ; i++){
    myPara[i].textContent = "Update by Tag Name"
};

//creating html elements dynamically using javascript
paragragh.innerHTML = "We are adding content dynamically using javascript"
container.appendChild(paragragh)

//remove  dynamically
container.removeChild(message)



listItem.innerHTML = "React"
items.appendChild(listItem)

items.removeChild(complete)
items.removeChild(finished)

profile.setAttribute("src", "profile.jpg")
console.log(profile.getAttribute("src"));