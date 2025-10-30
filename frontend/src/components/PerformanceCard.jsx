export default function PerformanceCard({ data }) {
  const info = data.data;
  console.log(info)

  return (
    <div className="bg-white p-4 shadow rounded mb-4">
      <h2 className="text-lg font-bold mb-2">{info.district_name}</h2>
      <p>Total Workers: {info.Total_No_of_Workers}</p>
      <p>Total Households: {info.Total_Households_Worked}</p>
      <p>Funds Utilized: ₹{info.Total_No_of_Workers}</p>
      <p>Avg Days Worked: {info.avg_days_worked}</p>
    </div>
  );
}
