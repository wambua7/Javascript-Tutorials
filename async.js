async function fetchUserDetails (userId) {
    console.log(`Starting the dashboard to fetch user data for user ${userId}...`);
    try {
        const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (!userResponse.ok) {
            throw new Error (`failed to fetch user information with status
                 ${userResponse.ok} ? "" : ${userResponse.status}`)
        }
        const user = await userResponse.json()
        console.log(user);
    } catch (error) {
        console.error(`Loading , error ${error.message}`);
    }
    finally {
        console.log(`Finished Attempt form ${userId}`);
    }
}

fetchUserDetails(2);


async function fetchStudent (id) {
    try {
        const response = await fetch(`students`)
        .then ( (response) => {
            response.json()
        })
        .then ( (data) => {
            response.data
        })
        console.log(data);
    } catch (error) {
        console.error(`Error failed to get student ${error.message}`);
    }
    finally{
        console.log("Finished getting students")
    }
}

fetchStudent(2);