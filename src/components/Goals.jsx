import React from "react";

const goals = [
  "Visit at least 30 countries and explore different cultures.",
  "Taste local dishes in 15 countries — try at least one street food in every country.",
  "Learn basic conversational phrases in 5 languages.",
  "See each of these natural wonders: Northern Lights, Machu Picchu, Great Barrier Reef."
];

export default function Goals() {
  return (
    <section id="goals" className="card">
      <h2>Travel Goals</h2>
      <ul className="goals-list">
        {goals.map((g, i) => (
          <li key={i}>• {g}</li>
        ))}
      </ul>
    </section>
  );
}
