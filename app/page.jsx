// pages/index.js (Next.js Pages Router)
// Or app/page.js (Next.js App Router)

import React from 'react';

export default function Home() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Momentum: Your Focus Flow</h1>
      {/* Section 1: Daily Check-In Component */}
      <section>
        <h2>☀️ Daily Check-In</h2>
        {/* Placeholder for the Check-In form/modal */}
      </section>

      {/* Section 2: Agenda & Task Tracking Component */}
      <section>
        <h2>✅ Today's Tasks & Agenda</h2>
        {/* Placeholder for the Agenda and Task List */}
      </section>

      {/* Confetti Placeholder (will be triggered by a state change) */}
      {/* <ConfettiCannon /> */}
    </div>
  );
}
