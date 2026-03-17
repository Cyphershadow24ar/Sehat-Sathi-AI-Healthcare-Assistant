import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { name: 'Home', path: '/' },
  { name: 'Chat', path: '/chat' },
  { name: 'Analytics', path: '/analytics' },
  { name: 'Reminders', path: '/reminders' },
  { name: 'About', path: '/about' },
];

export default function Sidebar() {
  return (
    <div className="bg-g-blue text-white min-h-screen w-64 p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-8">HealthBot</h1>
      <nav className="flex-1">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `block py-2 px-4 rounded mb-2 transition-colors ${
                isActive ? 'bg-g-green text-white' : 'hover:bg-g-soft hover:text-g-blue'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}


