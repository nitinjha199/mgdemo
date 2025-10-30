import axios from "axios";

const API_URL = "http://localhost:5000/api/performance";

export const getPerformance = async (state, district) => {
  try {
    const res = await axios.get(`${API_URL}/${state}/${district}`);
    return res.data;
  } catch (err) {
    alert("Error fetching data");
    return null;
  }
};
