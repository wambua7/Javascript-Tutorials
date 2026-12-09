//callback functions
// function showMessage (){
//     console.log("Assignment submitted successfully!");
// }

// function submitAssignment (callback){
//     console.log("Submitting assignment....");
//     callback();
// }
// submitAssignment(showMessage);


function submitAssignment ( callback){
    console.log("Submitting Assignment...");
    callback();
}
submitAssignment(function (){
    console.log("Assignment submitted successfully!");  // anonymous function
})

function greetStudent (name , callback){
    const message = `Welcome back, ${name}`
    callback(message);
}

greetStudent("Brian", function (message){
    console.log(message);
})

console.log("Start");

setTimeout( function (){
    console.log("Completed Task")
},2000);

console.log("End");


function getSum (num1 , num2 , callback){
    const total = num1 + num2 ;
    setTimeout ( () => {
    callback(total);
    },2000);

}

getSum(4,5,function (total){
    console.log(total);
});


//callback hell / pyramid of doom
// setTimeout( () => {
//     console.log("Baby Step 1 completed")
//     setTimeout( () => {
//         console.log("Baby step 2 completed")
//           setTimeout (() => {
//             console.log("Step 3 completed")
//         },1000 );
//             console.log("All steps completed")
//     },1000);
// },1000);



function getStudent(callback) {
    setTimeout(function () {
        console.log("Student found");

        callback({
            id: 1,
            name: "Amina"
        });
    }, 1000);
}

function getCourse(student, callback) {
    setTimeout(function () {
        console.log("Course found");

        callback({
            id: 101,
            title: "JavaScript"
        });
    }, 1000);
}

function getLessons(course, callback) {
    setTimeout(function () {
        console.log("Lessons found");

        callback([
            "Variables",
            "Functions",
            "Events"
        ]);
    }, 1000);
}

getStudent(function (student) {
    getCourse(student, function (course) {
        getLessons(course, function (lessons) {
            console.log(lessons);
        });
    });
});


