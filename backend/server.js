require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const performanceRoutes = require("./routes/performanceRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => res.send("MGNREGA API Running"));
app.use("/api/performance", performanceRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
