const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/testdb")
  .then(async () => {
    

    const Student = mongoose.model("Student", { name: String, age: Number, city: String }, "students");

    
    await Student.insertMany([
      { name: "manoj", age: 22, city: "coimbatore" },
      { name: "ragul", age: 25, city: "chennai" },
      { name: "priya", age: 19, city: "coimbatore" },
      { name: "karthik", age: 28, city: "bangalore" },
      { name: "divya", age: 21, city: "coimbatore" },
      { name: "sneha", age: 18, city: "chennai" },
    ]);
    console.log("Students inserted.");

    const allStudents = await Student.find();
    console.log("\nAll Students:", allStudents);

    const coimbatoreStudents = await Student.find({ city: "coimbatore" });
    console.log("\nStudents from Coimbatore:", coimbatoreStudents);

    const aged21Plus = await Student.find({ age: { $gte: 21 } });
    console.log("\nStudents with age >= 21:", aged21Plus);

    const sortedStudents = await Student.find().sort({ age: 1 });
    console.log("\nStudents sorted by age:", sortedStudents);

    await Student.updateOne({ name: "karthik" }, { $set: { city: "hyderabad" } });
    console.log("\nUpdated karthik’s city to hyderabad.");

    await Student.updateOne({ name: "divya" }, { $set: { age: 23 } });
    console.log("Updated divya’s age to 23.");

    await Student.deleteMany({ age: { $lt: 20 } });
    console.log("Deleted students whose age < 20.");

    const finalList = await Student.find();
    console.log("\nFinal List of Students:", finalList);

    await mongoose.disconnect();
  })
  .catch((err) => console.error(err));
