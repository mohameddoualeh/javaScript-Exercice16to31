async function fetchUsers() {
    try {
        console.log("Starting fetching data");
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!response.ok) {
        throw new Error(`HTTP Error! status ${response.status}`);
    }

    const users = await response.json();
    console.log( "List of users", users);

    } catch (error) {
        console.log(error);
    }
    
}


fetchUsers();