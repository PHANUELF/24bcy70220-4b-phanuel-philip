const model = require("../models/card.model");

// Get all cards with pagination
const getCards = (page = 1, limit = 10) => {
  const allCards = model.getAllCards();

  const totalCards = allCards.length;
  const totalPages = Math.ceil(totalCards / limit);

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedCards = allCards.slice(startIndex, endIndex);

  const result = {
    totalCards,
    totalPages,
    currentPage: page,
    limit,
    cards: paginatedCards,
  };

  if (endIndex < totalCards) {
    result.next = { page: page + 1, limit };
  }

  if (startIndex > 0) {
    result.previous = { page: page - 1, limit };
  }

  return result;
};

// Get single card
const getCard = (id) => {
  return model.getCardById(id);
};

// Create new card
const createCard = (data) => {
  return model.createCard(data);
};

// Update card
const updateCard = (id, data) => {
  return model.updateCard(id, data);
};

// Delete card
const deleteCard = (id) => {
  return model.deleteCard(id);
};

module.exports = {
  getCards,
  getCard,
  createCard,
  updateCard,
  deleteCard,
};