const EventEmitter = require("events");
class MyEmitter extends EventEmitter { }
const myEmitter = new MyEmitter();
myEmitter.on("greet", (name) => {
    console.log(`Hello, ${name}! Welcome to the system.`);
});
myEmitter.on("greet", (name) => {
    console.log(`Greeting event has been triggered for ${name}.`);
});
myEmitter.on("login", (username) => {
    console.log(`${username} has logged in successfully.`);
});
myEmitter.on("order", (item, price) => {
    console.log(`Order placed: ${item} costs ₹${price}`);
});
myEmitter.once("logout", (username) => {
    console.log(`${username} has logged out.`);
});
myEmitter.emit("greet", "Subhan");
myEmitter.emit("login", "Subhan");
myEmitter.emit("order", "Laptop", 50000);
myEmitter.emit("logout", "Subhan");
myEmitter.emit("logout", "Subhan");