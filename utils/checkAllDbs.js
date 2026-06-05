const mongoose = require("mongoose");
require("dotenv").config();

const UserSchema = new mongoose.Schema({
    firstname: String,
    lastname:  String,
    email:     String,
    phone:     String,
    password:  String,
    role:      { type: String, default: "user" },
});

async function run() {
    // Check every likely database
    const dbs = ["test", "petstore", "pet_store", "petstore_db"];

    for (const db of dbs) {
        const conn = await mongoose.createConnection(`mongodb://localhost:27017/${db}`).asPromise();
        const User = conn.model("User", UserSchema);
        const users = await User.find({}, { password: 0 });
        if (users.length > 0) {
            console.log(`\n=== DB: ${db} (${users.length} user(s)) ===`);
            console.log(JSON.stringify(users, null, 2));
        } else {
            console.log(`DB: ${db} — empty`);
        }
        await conn.close();
    }
    console.log("\nDone.");
}

run().catch(console.error);
