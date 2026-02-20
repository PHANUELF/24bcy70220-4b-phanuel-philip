const express = require("express");
const router = express.Router();
const controller = require("../controllers/card.controller");

// GET all cards (with pagination)
router.get("/", controller.getAllCards);

// GET single card
router.get("/:id", controller.getCardById);

// CREATE card
router.post("/", controller.createCard);

// UPDATE card
router.put("/:id", controller.updateCard);

// DELETE card
router.delete("/:id", controller.deleteCard);

module.exports = router;