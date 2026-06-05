const Pet = require("../Models/PetModel");

// GET /api/pets — all available pets
const getAllPets = async (req, res) => {
    try {
        const pets = await Pet.find({ status: "Available" });
        res.status(200).json({ message: "Pets fetched", data: pets });
    } catch (error) {
        res.status(500).json({ message: "Error fetching pets", error: error.message });
    }
};

// POST /api/pets — admin adds pet
const addPet = async (req, res) => {
    try {
        const { name, breed, age, gender, category, img, sellerName, sellerPhone, sellerEmail, sellerLocation } = req.body;
        if (!name || !breed || !age || !category) {
            return res.status(400).json({ message: "Name, breed, age and category are required" });
        }
        const pet = new Pet({ name, breed, age, gender, category, img, sellerName, sellerPhone, sellerEmail, sellerLocation });
        const saved = await pet.save();
        res.status(201).json({ message: "Pet added", data: saved });
    } catch (error) {
        res.status(500).json({ message: "Error adding pet", error: error.message });
    }
};

// PUT /api/pets/:id — admin updates pet
const updatePet = async (req, res) => {
    try {
        const updated = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: "Pet not found" });
        res.status(200).json({ message: "Pet updated", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Error updating pet", error: error.message });
    }
};

// DELETE /api/pets/:id
const deletePet = async (req, res) => {
    try {
        await Pet.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Pet deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting pet", error: error.message });
    }
};

module.exports = { getAllPets, addPet, updatePet, deletePet };
