const express = require("express");
const router = express.Router();
const { getAllItems, addItem, updateItem, deleteItem } = require("../Controllers/ItemController");

router.get("/",        getAllItems);
router.post("/",       addItem);
router.put("/:id",     updateItem);
router.delete("/:id",  deleteItem);

module.exports = router;
