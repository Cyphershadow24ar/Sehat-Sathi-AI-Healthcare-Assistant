import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Chat', path: '/chat' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Reminders', path: '/reminders' },
    { name: 'About', path: '/about' }
  ];

  return (
    <nav className="bg-g-blue text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-3 px-4">
        <div className="text-2xl font-bold">HealthBot</div>
        <ul className="flex space-x-4">
          {links.map(link => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`hover:text-g-green ${
                  location.pathname === link.path ? 'underline' : ''
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
