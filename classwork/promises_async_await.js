// ============================================
// ASYNC/AWAIT EXAMPLES
// ============================================

// Basic setTimeout example
// async function getData() {
//     setTimeout(function() {
//         console.log("I am inside set Timeout block")
//     }, 3000);
// }
// let output = getData();

// ============================================
// FETCH API EXAMPLES
// ============================================

// GET request example
// async function getData() {
//     // get request - async
//     let response = await fetch('https://jsonplaceholder.typicode.com/posts/1/comments');
//     // parse json - async
//     let data = await response.json();
//     console.log(data);
// }
// getData();

// Scenario:
// prepare url / api endpoint -> sync
// await //fetch data -> network call -> async
// process data -> sync

// ============================================
// POST REQUEST WITH HEADERS
// ============================================

const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const url = "https://jsonplaceholder.typicode.com/posts";

const options = {
    method: "POST",
    body: JSON.stringify({ username: "Gla University" }),
    headers: myHeaders,
};

// ============================================
// GET AND POST DATA FUNCTIONS
// ============================================

// apikey
async function getData() {
    const url = "https://dummyjson.com/posts";
    const response = await fetch(url);
    let data = await response.json();
    console.log("get data response: ", data);
}

async function postData() {
    const response = await fetch('https://dummyjson.com/posts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: 'BridgeLabz Solutions',
            userId: 5,
            /* other post data */
        })
    });
    let data = await response.json();
    console.log("post data response: ", data);
}

async function processData() {
    await postData();
    await getData();
}
processData();

// ============================================
// PROMISE CLASS PRACTICE
// ============================================

// Basic Promise with setTimeout
// let firstPromise = new Promise((resolve, reject) => {
//     setTimeout(function sayMyName() {
//         console.log("Gla University");
//     }, 0);
// });

// Promise with resolve and reject
let promise = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        resolve(10);
    } else {
        reject("Internal Server Error");
    }
});

// Handle the promise rejection
promise.catch((error) => {
    console.log("Promise rejected:", error);
});

// Promise chaining example
// promise
//     .then((message) => {
//         console.log("first msg:" + message);
//         return 20;
//     })
//     .then((message) => {
//         console.log("second msg: " + message);
//         return 30;
//     })
//     .then((message) => {
//         console.log("third msg: " + message);
//     })
//     .catch((error) => {
//         console.error(error);
//     })
//     .finally((message) => {
//         console.log("Done");
//     });

// Simple then/catch example
// promise
//     .then((message) => {
//         console.log("Then ka message is " + message);
//     })
//     .catch((error) => {
//         console.log("Error: " + error);
//     });

// ============================================
// PROMISE.ALL EXAMPLE
// ============================================

let promise1 = new Promise((resolve, reject) => {
    setTimeout(resolve, 1000, "First");
});

let promise2 = new Promise((resolve, reject) => {
    setTimeout(resolve, 2000, "Second");
});

let promise3 = new Promise((resolve, reject) => {
    setTimeout(reject, 4000, "Third");
});

Promise.all([promise3, promise2, promise1])
    .then((values) => {
        console.log(values);
    })
    .catch((error) => {
        console.error("error:" + error);
    });
