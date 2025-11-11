async function fetchData() {
    console.log("Star fetching data");
    const response = await fetch('./data29.json');
    //const response = await fetch('https://jsonplaceholder.typicode.com/photos');
    const data = await response.json();
    console.log("response:", data);
}

fetchData();