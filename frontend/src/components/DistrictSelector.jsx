import { useState } from "react";
import { getPerformance } from "../api/performance";

export default function DistrictSelector({ onDataFetched }) {
  const [state, setState] = useState("Bihar");
  const [district, setDistrict] = useState("");

  const handleFetch = async () => {
    if (!district) return alert("Enter a district name");
    const data = await getPerformance(state, district);
    console.log(data);
    onDataFetched(data);
  };

  return (
    <div className="flex flex-col gap-3 mb-6">
      <label className="font-semibold">Select District:</label>
      <input
        type="text"
        placeholder="e.g., Patna"
        className="p-2 border rounded"
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
      />
      <button
        onClick={handleFetch}
        className="bg-green-600 text-white p-2 rounded"
      >
        Fetch Performance
      </button>
    </div>
  );
}
