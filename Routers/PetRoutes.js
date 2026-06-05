const express = require("express");
const router = express.Router();
const { getAllPets, addPet, updatePet, deletePet } = require("../Controllers/PetController");

router.get("/",        getAllPets);
router.post("/",       addPet);
router.put("/:id",     updatePet);
router.delete("/:id",  deletePet);

module.exports = router;
