const mongoose = require("mongoose");

const performanceSchema = new mongoose.Schema({
  state: String,
  district: String,
  month: String,
  data: Object,
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Performance", performanceSchema);
