import React, { useState } from 'react';
import Card from '../components/Card';

export default function Reminders() {
  const [reminders, setReminders] = useState([
    { id: 1, text: 'Take vaccine dose 1', done: false },
    { id: 2, text: 'Check symptoms today', done: true }
  ]);

  const toggleDone = id => {
    setReminders(reminders.map(r => (r.id === id ? { ...r, done: !r.done } : r)));
  };

  return (
    <div className="grid gap-4 max-w-xl mx-auto">
      {reminders.map(r => (
        <Card key={r.id} title={r.text} value={r.done ? '✅' : '⏳'}>
          <button
            onClick={() => toggleDone(r.id)}
            className="text-sm bg-g-blue text-white px-3 py-1 rounded hover:bg-blue-800"
          >
            Mark as {r.done ? 'Pending' : 'Done'}
          </button>
        </Card>
      ))}
    </div>
  );
}
