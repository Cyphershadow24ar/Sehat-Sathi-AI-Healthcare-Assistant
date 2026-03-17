import React, { useEffect, useState } from 'react';
import { fetchAnalytics } from '../apis/mock';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell
} from 'recharts';
import Card from '../components/Card';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchAnalytics().then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card title="Symptom Checks" value={data.symptom_checks} />
      <Card title="Vaccine Reminders Sent" value={data.vaccine_reminders_sent} />
      <Card title="Outbreak Alerts" value={data.outbreak_alerts} />

      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-2">Messages Over Time</h2>
        <LineChart width={400} height={250} data={data.messages_over_time}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="count" stroke="#8884d8" />
        </LineChart>
      </div>

      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-2">Top Users</h2>
        <BarChart width={400} height={250} data={data.top_users}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="user" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#82ca9d" />
        </BarChart>
      </div>

      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-2">Intent Counts</h2>
        <PieChart width={400} height={250}>
          <Pie
            data={Object.entries(data.intent_counts).map(([name, value]) => ({ name, value }))}
            cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label
          >
            {Object.entries(data.intent_counts).map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>
    </div>
  );
}
