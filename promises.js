//Promises

// const assignment = new Promise (function (resolve , reject){
//     const submitted = true;
//     if (submitted){
//         resolve("Assignment submitted successfully")
//     }
//     else {
//         reject("Assignment submission failed")
//     }
// })

// assignment.then(function (message){
//     console.log(message);
// })

// .catch( (error) =>{
//     console.log(error);
// })
// .finally( () => {
//     console.log("Submission finished")
// })


// function getStudent() {
//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             console.log("Student found");

//             resolve({
//                 id: 1,
//                 name: "Amina"
//             });
//         }, 1000);
//     });
// }

// function getCourse(student) {
//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             console.log(`Course found for ${student.name}`);

//             resolve({
//                 id: 101,
//                 title: "JavaScript"
//             });
//         }, 1000);
//     });
// }

// function getLessons(course) {
//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             console.log(`Lessons found for ${course.title}`);

//             resolve([
//                 "Variables",
//                 "Functions",
//                 "Events"
//             ]);
//         }, 1000);
//     });
// }

// getStudent()
//     .then(function (student) {
//         return getCourse(student);
//     })
//     .then(function (course) {
//         return getLessons(course);
//     })
//     .then(function (lessons) {
//         console.log(lessons);
//     })
//     .catch(function (error) {
//         console.log(error);
//     })
//     .finally(function () {
//         console.log("Student data processed ")
//     });


function getStudent (){
    return new Promise ( function (resolve){
        setTimeout ( () => {
            console.log("Student Found");
            
                     resolve({
                id: 1,
                name: "Amina"
            });
        }, 1000);
    });
}

function getCourse(student) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log(`Course found for ${student.name}`);

            resolve({
                id: 101,
                title: "JavaScript"
            });
        }, 1000);
    });
}

function getLessons(course) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log(`Lessons found for ${course.title}`);

            resolve([
                "Variables",
                "Functions",
                "Events"
            ]);
        }, 1000);
    });
}

async function loadStudentLessons() {
    try {
        const student = await getStudent();
        const course = await getCourse(student);
        const lessons = await getLessons(course);

        console.log(lessons);
    } catch (error) {
        console.log(error);
    }
}

loadStudentLessons();