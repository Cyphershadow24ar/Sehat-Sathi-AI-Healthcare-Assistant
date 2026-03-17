import React from "react";
import Card from "../components/Card";
import Chart from "../components/Chart";

const sampleData = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 50 },
  { name: "Mar", value: 40 },
];

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">HealthBot Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="Patients" value={120} />
        <Card title="Appointments" value={45} />
        <Card title="Doctors" value={10} />
      </div>

      {/* Chart */}
      <div className="mt-8">
        <Chart data={sampleData} />
      </div>
    </div>
  );
}

