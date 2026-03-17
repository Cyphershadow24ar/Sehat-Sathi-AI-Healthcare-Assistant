import React from 'react';

export default function Card({ title, value, icon, color }) {
  return (
    <div className={`flex items-center p-6 rounded-lg shadow-md ${color} text-white`}>
      <div className="text-3xl mr-4">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

