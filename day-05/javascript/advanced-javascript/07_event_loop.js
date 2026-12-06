console.log("===== JAVASCRIPT EVENT LOOP =====");

console.log("1. Start");

setTimeout(() => {
    console.log("2. setTimeout Callback");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise Callback");
});

console.log("4. End");

console.log("===== PROGRAM COMPLETED =====");