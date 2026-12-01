// Vercel serverless function. The key stays on the server (Vercel env var GEMINI_API_KEY).
module.exports = async function handler(req, res) {
  try {
    const text = String((req.body && req.body.text) || "").slice(0, 1500);
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const prompt = `You analyse Indian government grievances written in Hindi or English.
Return ONLY JSON with keys: department, root_cause, summary_english, summary_hindi, preventive_action, severity (low|medium|high).
Focus on the service-delivery root cause and a preventive fix for officers. Never suggest action against the complainant.
Complaint: ${text}`;
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" } }) });
    const d = await r.json();
    res.status(200).json(JSON.parse(d.candidates[0].content.parts[0].text));
  } catch (e) { res.status(200).json({ fallback: true }); }
};
