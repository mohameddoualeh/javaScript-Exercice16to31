function fetchUserData () {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = false;
            if (success) {
                resolve("Data fetched successfully");
            } else {
                reject("Failed to fetch data ");
            }
        }, 2000);
    })
}

async function displayUserData() {
    try {
        const user = await fetchUserData();
        console.log(user);
    } catch (error) {
        console.log(error);
    }
}

displayUserData();

