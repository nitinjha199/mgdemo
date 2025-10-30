import { useState } from "react";
import DistrictSelector from "../components/DistrictSelector";
import PerformanceCard from "../components/PerformanceCard";
import ChartSection from "../components/ChartSection";

export default function Home() {
  const [data, setData] = useState(null);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <DistrictSelector onDataFetched={setData} />
      {data && (
        <>
          <PerformanceCard data={data} />
          <ChartSection data={data.data} />
        </>
      )}
    </div>
  );
}
