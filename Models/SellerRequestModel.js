const mongoose = require("mongoose");

const SellerRequestSchema = new mongoose.Schema({
    userId:       { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    userEmail:    { type: String },
    businessName: { type: String, required: true },
    businessType: { type: String, required: true },
    phone:        { type: String, required: true },
    email:        { type: String, required: true },
    address:      { type: String, required: true },
    description:  { type: String, required: true },
    img:          { type: String },   // base64 or URL of uploaded image
    status:       { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
}, { timestamps: true });

module.exports = mongoose.model("SellerRequest", SellerRequestSchema);
