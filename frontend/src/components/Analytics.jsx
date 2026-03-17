import React, { useEffect, useState } from "react";
import { getAnalytics } from "../apis/api";

function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAnalytics();
        setData(res.data.analytics);
      } catch (err) {
        console.error("Analytics Error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg mb-6">
      <h2 className="text-xl font-bold mb-3 text-indigo-700">📊 Analytics</h2>
      {!data ? (
        <p>Loading analytics...</p>
      ) : (
        <ul className="list-disc ml-5 text-gray-700">
          {Object.entries(data).map(([key, value]) => (
            <li key={key}>
              <span className="font-semibold">{key}:</span> {value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Analytics;
