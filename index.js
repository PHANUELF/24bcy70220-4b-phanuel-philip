const express = require("express");
const cors = require("cors");

const cardRoutes = require("./routes/card.routes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Card Collection API");
});

app.use("/cards", cardRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});