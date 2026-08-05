const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let projects = [
  { id: 1, title: "Soil2Sale", description: "AI-based farmer support system" },
  { id: 2, title: "FoodLens", description: "Food recognition app" }
];

app.get("/api/projects", (req, res) => {
  res.json(projects);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
