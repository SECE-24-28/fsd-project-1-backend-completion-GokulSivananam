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
    const testConn = await mongoose.createConnection("mongodb://localhost:27017/test").asPromise();
    const petConn  = await mongoose.createConnection(process.env.MONGO_URL).asPromise();

    const TestUser = testConn.model("User", UserSchema);
    const PetUser  = petConn.model("User", UserSchema);

    // Fix missing roles in test db first
    await TestUser.updateMany({ role: { $exists: false } }, { $set: { role: "user" } });

    const users = await TestUser.find({});
    console.log(`Found ${users.length} user(s) in test db`);

    for (const u of users) {
        const exists = await PetUser.findOne({ email: u.email });
        if (exists) {
            // update role if missing
            if (!exists.role) {
                await PetUser.updateOne({ email: u.email }, { $set: { role: "user" } });
                console.log(`Updated role for existing: ${u.email}`);
            } else {
                console.log(`Skip (already exists): ${u.email}`);
            }
        } else {
            await PetUser.create({
                firstname: u.firstname,
                lastname:  u.lastname,
                email:     u.email,
                phone:     u.phone,
                password:  u.password,
                role:      u.role || "user",
            });
            console.log(`Moved: ${u.email}`);
        }
    }

    const all = await PetUser.find({}, { password: 0 });
    console.log("\n--- petstore users ---");
    console.log(JSON.stringify(all, null, 2));

    await testConn.close();
    await petConn.close();
    console.log("Done.");
}

run().catch(console.error);
