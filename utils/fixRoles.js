const mongoose = require("mongoose");
require("dotenv").config();
const User = require("../Models/UserModel");

mongoose.connect(process.env.MONGO_URL)
    .then(async () => {
        const result = await User.updateMany(
            { role: { $exists: false } },
            { $set: { role: "user" } }
        );
        console.log("Updated:", result.modifiedCount, "document(s)");

        const all = await User.find({}, { password: 0 });
        console.log(JSON.stringify(all, null, 2));

        mongoose.disconnect();
    })
    .catch(err => console.error(err));
