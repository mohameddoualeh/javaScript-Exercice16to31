function fetchUserData() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            const success = true;
            if (success) {
                resolve("Data fetched successfully");
            }else {
                reject("Failed to fetch data")
            }
        }, 2000);
    })
}

fetchUserData()
.then((message) => console.log(message))
.catch((error) => console.log(error))