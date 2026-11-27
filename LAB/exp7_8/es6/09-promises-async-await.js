// 3.9 Promises and Async/Await
// Run: node es6/09-promises-async-await.js

// Promise
const fetchData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve("Data loaded"), 1000);
    });
};

fetchData().then(data => console.log(data));

// Async/Await
async function loadData() {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
loadData();
