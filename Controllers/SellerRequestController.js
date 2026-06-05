const SellerRequest = require("../Models/SellerRequestModel");

// POST /api/seller-requests — logged-in user submits request
const submitRequest = async (req, res) => {
    try {
        const { userId, userEmail, businessName, businessType, phone, email, address, description, img } = req.body;
        if (!userId || !businessName || !businessType || !phone || !email || !address || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const request = new SellerRequest({ userId, userEmail, businessName, businessType, phone, email, address, description, img });
        const saved = await request.save();
        res.status(201).json({ message: "Request submitted", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error submitting request", error: error.message });
    }
};

// GET /api/seller-requests — admin gets all requests
const getAllRequests = async (req, res) => {
    try {
        const requests = await SellerRequest.find().sort({ createdAt: -1 });
        res.status(200).json({ message: "Requests fetched", data: requests });
    } catch (error) {
        res.status(500).json({ message: "Error fetching requests", error: error.message });
    }
};

// PUT /api/seller-requests/:id/approve — admin approves
const approveRequest = async (req, res) => {
    try {
        const updated = await SellerRequest.findByIdAndUpdate(
            req.params.id,
            { status: "Approved" },
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Request not found" });
        res.status(200).json({ message: "Request approved", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error approving request", error: error.message });
    }
};

// PUT /api/seller-requests/:id/reject — admin rejects
const rejectRequest = async (req, res) => {
    try {
        const updated = await SellerRequest.findByIdAndUpdate(
            req.params.id,
            { status: "Rejected" },
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Request not found" });
        res.status(200).json({ message: "Request rejected", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error rejecting request", error: error.message });
    }
};

module.exports = { submitRequest, getAllRequests, approveRequest, rejectRequest };
