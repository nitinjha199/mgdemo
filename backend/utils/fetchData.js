const axios = require("axios");

const fetchFromGovAPI = async () => {
  try {
    const { data } = await axios.get(process.env.DATA_API);
    return data.records; // assuming data.gov.in returns records[]
  } catch (err) {
    console.error("API Fetch Failed:", err.message);
    return [];
  }
};

module.exports = fetchFromGovAPI;
