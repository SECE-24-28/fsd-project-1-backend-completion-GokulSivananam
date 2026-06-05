const Item = require("../Models/ItemModel");

// GET /api/items — all items
const getAllItems = async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json({ message: "Items fetched", data: items });
    } catch (error) {
        res.status(500).json({ message: "Error fetching items", error: error.message });
    }
};

// POST /api/items — admin adds item
const addItem = async (req, res) => {
    try {
        const { name, category, petType, price, stock, description, img, badge, rating, reviews } = req.body;
        if (!name || !category || !price) {
            return res.status(400).json({ message: "Name, category and price are required" });
        }
        const item = new Item({ name, category, petType, price, stock, description, img, badge, rating, reviews });
        const saved = await item.save();
        res.status(201).json({ message: "Item added", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error adding item", error: error.message });
    }
};

// PUT /api/items/:id — admin updates item
const updateItem = async (req, res) => {
    try {
        const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: "Item not found" });
        res.status(200).json({ message: "Item updated", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error updating item", error: error.message });
    }
};

// DELETE /api/items/:id
const deleteItem = async (req, res) => {
    try {
        await Item.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Item deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting item", error: error.message });
    }
};

module.exports = { getAllItems, addItem, updateItem, deleteItem };
