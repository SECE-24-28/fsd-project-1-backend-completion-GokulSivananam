const mongoose = require("mongoose");

const PetSchema = new mongoose.Schema({
    name:        { type: String, required: true },
    breed:       { type: String, required: true },
    age:         { type: String, required: true },
    gender:      { type: String, enum: ["Male", "Female", "—"], default: "—" },
    category:    { type: String, required: true }, // Dogs, Cats, Fish, Birds, Small Pets, Reptiles
    img:         { type: String },
    status:      { type: String, enum: ["Available", "Adopted"], default: "Available" },
    // seller / owner info
    sellerId:    { type: mongoose.Schema.Types.ObjectId, ref: "SellerRequest" },
    sellerName:  { type: String },
    sellerPhone: { type: String },
    sellerEmail: { type: String },
    sellerLocation: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Pet", PetSchema);
