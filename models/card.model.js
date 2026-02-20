let cards = [];

// Get all cards
const getAllCards = () => {
  return cards;
};

// Get card by ID
const getCardById = (id) => {
  return cards.find((card) => card.id === id);
};

// Create a new card
const createCard = (cardData) => {
  const newCard = {
    id: Date.now(),
    ...cardData,
  };
  cards.push(newCard);
  return newCard;
};

// Update a card
const updateCard = (id, updatedData) => {
  const index = cards.findIndex((card) => card.id === id);
  if (index === -1) return null;

  cards[index] = { ...cards[index], ...updatedData };
  return cards[index];
};

// Delete a card
const deleteCard = (id) => {
  const index = cards.findIndex((card) => card.id === id);
  if (index === -1) return null;

  const deletedCard = cards.splice(index, 1);
  return deletedCard[0];
};

module.exports = {
  getAllCards,
  getCardById,
  createCard,
  updateCard,
  deleteCard,
};