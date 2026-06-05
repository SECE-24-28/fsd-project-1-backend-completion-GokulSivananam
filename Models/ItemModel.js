const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
    name:        { type: String, required: true },
    category:    { type: String, required: true }, // e.g. Food, Toys, Grooming, Accessories, Health
    petType:     { type: String },                 // Dogs, Cats, Birds, Fish, All
    price:       { type: Number, required: true },
    stock:       { type: Number, default: 0 },
    description: { type: String },
    img:         { type: String },
    badge:       { type: String },                 // Best Seller, New, Sale
    rating:      { type: Number, default: 4.5 },
    reviews:     { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Item", ItemSchema);
