"use client";

import { useEffect, useState } from "react";

export default function SiteContentPage() {
  const [data, setData] = useState({
    heroTitle: "",
    heroSubtitle: "",
    contactEmail: "",
    contactPhone: ""
  });

  useEffect(() => {
    fetch("/api/site-content")
      .then(res => res.json())
      .then(d => d && setData(d));
  }, []);

  const save = async () => {
    await fetch("/api/site-content", {
      method: "POST",
      body: JSON.stringify(data)
    });

    alert("Saved!");
  };

  return (
    <div>
      <h2>Edit Site Content</h2>

      <input
        placeholder="Hero Title"
        value={data.heroTitle}
        onChange={e => setData({ ...data, heroTitle: e.target.value })}
      />

      <input type="text"
        placeholder="Hero Subtitle"
        value={data.heroSubtitle}
        onChange={e => setData({ ...data, heroSubtitle: e.target.value })}
      />

      <input type="email"
        placeholder="Email"
        value={data.contactEmail}
        onChange={e => setData({ ...data, contactEmail: e.target.value })}
      />

      <input  type="tel"
        placeholder="Phone"
        value={data.contactPhone}
        onChange={e => setData({ ...data, contactPhone: e.target.value })}
      />

      <input type="submit" value="Save" onClick={save} />
    </div>
  );
}