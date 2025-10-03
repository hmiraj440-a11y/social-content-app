export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { topic, platform, tone } = req.body;

  const prompt = `
Generate a ${platform} post in ${tone} tone about "${topic || "general mood content"}".
Include hashtags and make it ready to post.
`;

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        max_tokens: 600
      }),
    });

    const data = await openaiRes.json();
    const content = data.choices?.[0]?.message?.content || "No result";
    res.status(200).json({ result: content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ result: "Server error" });
  }
}
