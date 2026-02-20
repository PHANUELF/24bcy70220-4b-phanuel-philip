const service = require("../services/card.service");

// GET /cards (with pagination)
const getAllCards = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = service.getCards(page, limit);
  res.json(result);
};

// GET /cards/:id
const getCardById = (req, res) => {
  const id = parseInt(req.params.id);
  const card = service.getCard(id);

  if (!card) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json(card);
};

// POST /cards
const createCard = (req, res) => {
  const { suit, value, collection } = req.body;

  if (!suit || !value || !collection) {
    return res.status(400).json({
      message: "suit, value and collection are required",
    });
  }

  const newCard = service.createCard(req.body);
  res.status(201).json(newCard);
};

// PUT /cards/:id
const updateCard = (req, res) => {
  const id = parseInt(req.params.id);
  const updated = service.updateCard(id, req.body);

  if (!updated) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json(updated);
};

// DELETE /cards/:id
const deleteCard = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = service.deleteCard(id);

  if (!deleted) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json({ message: "Card deleted successfully" });
};

module.exports = {
  getAllCards,
  getCardById,
  createCard,
  updateCard,
  deleteCard,
};