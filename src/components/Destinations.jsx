import React from "react";

const places = [
  {
    name: "Paris, France",
    region: "Europe",
    attraction: "Eiffel Tower",
    why: "I want to experience the art, cafes, and the romantic atmosphere. The city's museums and architecture fascinate me."
  },
  {
    name: "Kyoto, Japan",
    region: "Asia",
    attraction: "Fushimi Inari Shrine & cherry blossoms",
    why: "I want to immerse in traditional culture, temples, and seasonal nature — especially the sakura season."
  },
  {
    name: "Reykjavík / Iceland",
    region: "Europe",
    attraction: "Northern Lights & scenic landscapes",
    why: "To see the Northern Lights and dramatic geology — waterfalls, glaciers, and volcanic fields."
  },
  {
    name: "Machu Picchu, Peru",
    region: "South America",
    attraction: "Incan ruins & Andean trails",
    why: "To hike the trails and explore ancient history set against breathtaking mountain scenery."
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="card">
      <h2>Dream Destinations</h2>
      <div className="dest-list">
        {places.map((p, i) => (
          <article key={i} className="dest-item">
            <h3>{p.name}</h3>
            <p className="muted">{p.region} — Main attraction: <strong>{p.attraction}</strong></p>
            <p>{p.why}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
