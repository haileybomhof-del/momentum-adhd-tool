import React from 'react';
import TaskTracker from '../components/TaskTracker'; // <-- Import it

export default function Home() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Momentum: Your Focus Flow</h1>
      
      {/* ☀️ Placeholder for Daily Check-In will go here later */}
      <section style={{ marginBottom: '40px' }}>
        <h2>☀️ Daily Check-In & Agenda</h2>
        <p>This will be built out to set your primary focus for the day!</p>
      </section>

      {/* ✅ Task Tracking Component */}
      <section>
        <h2>✅ Task Tracker</h2>
        <TaskTracker /> {/* <-- Add the component here */}
      </section>
      
    </div>
  );
}
