const express = require("express");
const router = express.Router();
const { submitRequest, getAllRequests, approveRequest, rejectRequest } = require("../Controllers/SellerRequestController");

router.post("/",                 submitRequest);
router.get("/",                  getAllRequests);
router.put("/:id/approve",       approveRequest);
router.put("/:id/reject",        rejectRequest);

module.exports = router;
