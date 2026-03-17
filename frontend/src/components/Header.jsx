import React from 'react';

export default function Header() {
  return (
    <header className="bg-white shadow px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <button className="px-4 py-2 bg-g-green text-white rounded hover:bg-g-blue transition">
        Logout
      </button>
    </header>
  );
}
