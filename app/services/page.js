"use client";

import { useEffect, useState } from "react";

export default function ServicesPage() {
  const [sections, setSections] = useState([]);

  useEffect(() => {
    fetch("/api/sections?category=services")
      .then(res => res.json())
      .then(setSections);
  }, []);

  return (
    <div>
      {sections.map((s) => (
        <div key={s._id}>{s.type}</div>
      ))}
    </div>
  );
}