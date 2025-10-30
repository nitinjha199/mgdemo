const Performance = require("../models/Performance");
const fetchFromGovAPI = require("../utils/fetchData");

exports.getDistrictPerformance = async (req, res) => {
  try {
    const { state, district } = req.params;

    // check local DB cache first
    let record = await Performance.findOne({ state, district }).sort({ updatedAt: -1 });

    if (record && (Date.now() - record.updatedAt.getTime()) < 7 * 24 * 60 * 60 * 1000) {
      // return cached data if less than 7 days old
      return res.json(record);
    }

    // else fetch fresh data
    const allData = await fetchFromGovAPI();
    console.log("Fetched records from Gov API:",allData);

    // find matching district
    const distData = allData.find(
      d => d.district_name?.toLowerCase() === district.toLowerCase()
    );

    if (!distData) return res.status(404).json({ message: "District not found" });

    // save/update to DB
    const newRecord = await Performance.findOneAndUpdate(
      { state, district },
      { data: distData, updatedAt: Date.now() },
      { upsert: true, new: true }
    );

    res.json(newRecord);
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};
