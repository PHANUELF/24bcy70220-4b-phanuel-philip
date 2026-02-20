const express = require("express");
const cors = require("cors");

const cardRoutes = require("./routes/card.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Card Collection API");
});

// Cards routes
app.use("/cards", cardRoutes);

// Only run server locally (NOT on Vercel)
if (process.env.NODE_ENV !== "production") {
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;