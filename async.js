const loadUsers = document.getElementById('loadUser');
const message = document.getElementById('message');
const studentList = document.getElementById('userList');
const characterGrid = document.getElementById("characterGrid");
const chara = document.getElementById("chara");
const loadCharacter = document.getElementById("loadCharacter")
const speciesFilter = document.getElementById("speciesFilter");
const statusFilter = document.getElementById("statusFilter");

let characters = [];
// loadUsers.addEventListener("click", () => {
//    fetchUserDetails();   
// })

async function fetchUserDetails() {

     message.textContent = "Loading users..."
     studentList.innerHTML = "";
    // console.log(`Starting the dashboard to fetch user data for ...`);
    try {
        const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users`);
        if (!userResponse.ok) {
            throw new Error(`Failed to fetch user information with status
                 ${userResponse.ok ? "" : userResponse.status}`);
        }
        const users = await userResponse.json()
        users.forEach((user) => {
            console.log(user)
            const li = document.createElement("li")
            li.textContent = user.name;
            studentList.appendChild(li)
        })
        message.textContent = "Users loaded successfully."
    } catch (error) {
       console.error("Loading error:", error.message) 
    }finally {
        console.log(`Finished attempt for users`)
    }
}


async function fetchCharacters() {
    try {
        chara.textContent = "Loading characters...";
        characterGrid.innerHTML = "";
        const resp = await fetch("https://rickandmortyapi.com/api/character");
        if (!resp.ok) {
            throw new Error(`Request failed: ${resp.status}`);
        }

        const data = await resp.json();
        console.log(data)
        characters = data.results;
        console.log(characters)
        speciesFilter.disabled = false;
        statusFilter.disabled = false;

        chara.textContent = `${characters.length} characters loaded`;

        displayCharacters(characters);

    } catch (error) {
     console.error("Failed fetching characters:", error);
     chara.textContent = `Error: ${error.message}`   
    }
}

function displayCharacters(characters) {

    characterGrid.innerHTML = "";

    if (characters.length === 0) {
        chara.textContent = "No matching characters found.";
        return;
    }

    characters.forEach((character) => {

        // Create card
        const card = document.createElement("div");

        card.className = `
            bg-slate-900
            border border-slate-800
            rounded-2xl
            overflow-hidden
            shadow-lg
            hover:shadow-green-500/10
            hover:border-green-500/50
            hover:-translate-y-1
            transition duration-300
        `;

        // Character image
        const img = document.createElement("img");

        img.src = character.image;
        img.alt = character.name;

        img.className = `
            w-full
            aspect-square
            object-cover
        `;

        // Character details container
        const details = document.createElement("div");

        details.className = "p-5";

        // Character name
        const name = document.createElement("h3");

        name.textContent = character.name;

        name.className = `
            text-lg
            font-bold
            text-white
            mb-3
        `;

        // Species
        const species = document.createElement("p");

        species.textContent = `Species: ${character.species}`;

        species.className = `
            text-sm
            text-slate-400
            mb-2
        `;

        // Status
        const status = document.createElement("p");

        status.className = "text-sm font-semibold";

        status.textContent = `Status: ${character.status}`;

        // Status colors
        if (character.status === "Alive") {
            status.classList.add("text-green-400");
        } else if (character.status === "Dead") {
            status.classList.add("text-red-400");
        } else {
            status.classList.add("text-yellow-400");
        }

        // Append elements
        details.append(name, species, status);

        card.append(img, details);

        characterGrid.appendChild(card);

    });
}


function filterCharacters() {
    const selectedStatus = statusFilter.value;
    const selectedSpecies = speciesFilter.value;

    const filteredCharacters = characters.filter((character) => {
        const matchedSpecies = 
            selectedSpecies === "all" || 
            character.species === selectedSpecies;

        const matchedStatus = 
            selectedStatus === "all" || 
            character.status === selectedStatus;

        return matchedSpecies && matchedStatus;    
    })
    displayCharacters(filteredCharacters);
    chara.textContent = `showing ${filteredCharacters.length} characters`;
}

speciesFilter.addEventListener("change", filterCharacters);
statusFilter.addEventListener("change", filterCharacters);


loadCharacter.addEventListener("click", () => {
    fetchCharacters()
})
// fetchUserDetails(1)

// const students = [
//     { id: 1, name: "John", course: "Software Engineering" },
//     { id: 2, name: "Mary", course: "Data Science" },
//     { id: 3, name: "Peter", course: "Cybersecurity" }
// ];

async function fetchStudent(id) {
    try {
        const response = await fetch('students.json')
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
        }
        const students = await response.json()

        const student = students.find((item) => item.id === id);
        if (!student) {
            throw new Error(`Student with ${id} not found`)
        }
        console.log(student)
        return student;
    } catch (error) {
        console.error("failed to get student:", error.message)
    } finally {
        console.log("Finished getting student")
    }
}
fetchStudent(1)