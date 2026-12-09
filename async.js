const btn = document.getElementById("loadUser");
const message = document.getElementById("message");
const studentList = document.getElementById("userList");

const button = document.getElementById("getBtn");
const info = document.getElementById("info");
const list = document.getElementById("lists");

btn.addEventListener("click", () => {  
    fetchUserDetails();
});

  async function fetchUserDetails () {
    message.textContent = "Loading Users...."
    studentList.innerHTML = ""

    console.log(`Starting the dashboard to fetch user data for user ...`);
    try {
        const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/`);
        if (!userResponse.ok) {
            throw new Error (`failed to fetch user information with status
                 ${userResponse.ok} ? "" : ${userResponse.status}`)
        }
        const users = await userResponse.json()
        users.forEach( (user) => {
            const li = document.createElement('li')
            li.textContent = user.name
            studentList.appendChild(li)
        })
        message.textContent = "Users Loaded Successfully."
    } catch (error) {
        console.error(`Loading , error ${error.message}`);
    }
    finally {
        console.log(`Finished Attempt form `);
    }
}   

// async function fetchStudent(id) {
//     try {
//         const response = await fetch('./students.json')
//       if(!response.ok) {
//       throw new Error(`HTTP error :${response.status}`);

//       }
//       const students = await response.json()
//         const student= students.find((item) => item.id === id)
//         if(!student) {
//             throw new Error(`Student with ${id} not found`)
//         } 
//       console.log(students)
//         return student;
//     } catch (error){
//       console.error("failed to get student:", error.message)
//     } finally {
//         console.log("finished getting student")
//     }
// }
// fetchStudent(1)


button.addEventListener("click", () => {
    getCharacters();
});

async function getCharacters() {
    
    try {
        info.textContent = "Getting characters for you"
        list.innerHTML = ""

        const response = await fetch(`https://rickandmortyapi.com/api/character`);
        if (!response.ok) {
            throw new Error (`Request failed  ${response.status}`)
        }
        const data = await response.json();
        const characters = data.results
        console.log(characters);
        characters.forEach( character => {
            const card = document.createElement('div')
            card.classList.add("card")

            const img = document.createElement('img') 
            img.src = character.image
            img.alt = character.name

            const name = document.createElement('h3')
            name.textContent = character.name

            const meta = document.createElement('p')
            meta.textContent =  `${character.species} ${character.status}`

            card.append(img, meta ,name)
            list.appendChild(card)
        })
        info.textContent = "Users fetched successfully"

        
    } catch (error) {
        console.error("Failed loading characters" , error);
        character.textContent = `Error : ${error.message}`
    }
    finally {
        console.log(`Finished retrieving users`);
    }
}