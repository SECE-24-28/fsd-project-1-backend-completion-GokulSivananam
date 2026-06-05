const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const migrateRoles = require("./utils/migrateRoles");

const app = express();
app.use(express.json({ limit: "10mb" }));  // allow base64 images
app.use(cors());

// ── Routes ──
const userRoutes         = require("./Routers/UserRoutes");
const itemRoutes         = require("./Routers/ItemRoutes");
const petRoutes          = require("./Routers/PetRoutes");
const sellerReqRoutes    = require("./Routers/SellerRequestRoutes");

app.use("/api/user",            userRoutes);
app.use("/api/items",           itemRoutes);
app.use("/api/pets",            petRoutes);
app.use("/api/seller-requests", sellerReqRoutes);

mongoose.connect(process.env.MONGO_URL)
    .then(async () => {
        console.log("Connection to mongo_db Successfull...");
        await migrateRoles();
        app.listen(5000, () => {
            console.log("Port is running on 5000");
        });
    })
    .catch((err) => { console.log("Connection to mongo_db FAILED. ", err); });
