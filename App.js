import React, { useState } from "react";

export default function App() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Friendly");
  const [result, setResult] = useState("");

  async function handleGenerate() {
    setResult("Generating...");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, platform, tone }),
    });
    const data = await res.json();
    setResult(data.result);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Universal Social Content Creator</h1>
      <input placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} /><br /><br />
      <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
        <option>Instagram</option>
        <option>Facebook</option>
        <option>Twitter</option>
        <option>LinkedIn</option>
        <option>YouTube</option>
        <option>Pinterest</option>
      </select><br /><br />
      <select value={tone} onChange={(e) => setTone(e.target.value)}>
        <option>Friendly</option>
        <option>Professional</option>
        <option>Funny</option>
        <option>Emotional</option>
        <option>Short & Punchy</option>
      </select><br /><br />
      <button onClick={handleGenerate}>Generate</button>
      <pre>{result}</pre>
    </div>
  );
}
