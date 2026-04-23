const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")
    .then(() => console.log("Connected to MongoDB using Mongoose"))
    .catch((err) => console.log("Connection Error:", err));

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model("Student", studentSchema);

async function runApp() {
    try {
        await Student.insertMany([
            { name: "Ali", age: 20, course: "BCA" },
            { name: "Sara", age: 22, course: "BSc" },
            { name: "John", age: 21, course: "BCom" }
        ]);

        console.log("Data inserted successfully");

        const students = await Student.find();

        console.log("Student Records:");
        students.forEach((student) => {
            console.log(
                `Name: ${student.name}, Age: ${student.age}, Course: ${student.course}`
            );
        });

    } catch (err) {
        console.log("Error:", err);
    } finally {
        mongoose.connection.close();
    }
}

runApp();