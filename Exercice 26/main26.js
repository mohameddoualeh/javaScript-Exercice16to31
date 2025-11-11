function delayBocking() {
    alert("fetching dat user");
    return "Blocking delay completed!";
}

console.log("Star blocking delay");
console.log(delayBocking());
console.log("This message is blocked until delay is complete");


function delayNonblocking(callback) {
    setTimeout(() => {
        callback("Nonblocking delay completed");
    }, 2000);
};

console.log("Star Nonblocking delay");

delayNonblocking((message) => {
    console.log(message);
})

console.log("This message is blocked until delay is complete")