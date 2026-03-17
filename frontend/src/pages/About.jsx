import React from 'react';

export default function About() {
  return (
    <div className="max-w-3xl mx-auto bg-white shadow rounded p-6 space-y-4">
      <h1 className="text-2xl font-bold text-g-blue">About HealthBot</h1>
      <p>
        HealthBot is a smart health assistant that allows users to chat with an AI,
        track reminders, and monitor analytics on symptoms, vaccines, and alerts.
      </p>
      <p>
        Our team aims to make healthcare management simple and interactive, providing
        insights and guidance right at your fingertips.
      </p>
      <h2 className="text-xl font-semibold text-g-green">Team</h2>
      <ul className="list-disc list-inside">
        <li>Sweta Mishra - Frontend & Backend Integration</li>
        <li>Ashu - AI & Chat Module</li>
        <li>Anu - Analytics & Data Visualization</li>
      </ul>
    </div>
  );
}
