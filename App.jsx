import { useState } from "react";

export default function App() {
  const [crm, setCrm] = useState("");
  const [meeting, setMeeting] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = () => {
    setLoading(true);
    setResult("");

    setTimeout(() => {
      setResult(`## 🧠 Client Intent
- Client wants better ROI and faster deployment

## ⚠️ Risks & Objections
- Pricing concern - High
- Competitor evaluation - Medium

## 📈 Buying Signals
- Strong interest in product
- Asked about implementation timeline

## 💡 Suggested Response
"We understand your concern around pricing. Based on your goals for faster deployment and ROI, our solution can reduce operational costs by 30% within the first 3 months. Would you be open to a quick demo tailored to your use case?"

## 🎯 Closing Strategy
1. Emphasize ROI
2. Offer tailored demo
3. Address pricing with value justification

## 📊 Deal Score
75% (Strong interest but pricing concern)

## 📌 Final Summary
- Client is interested but price sensitive
- ROI clarity is key to closing
`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6">
        AI Deal Intelligence Agent
      </h1>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <textarea
          placeholder="CRM Data"
          value={crm}
          onChange={(e) => setCrm(e.target.value)}
          className="p-3 rounded-xl bg-white/10"
        />
        <textarea
          placeholder="Meeting Notes"
          value={meeting}
          onChange={(e) => setMeeting(e.target.value)}
          className="p-3 rounded-xl bg-white/10"
        />
        <textarea
          placeholder="Email Conversations"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 rounded-xl bg-white/10"
        />
      </div>

      <button
        onClick={analyze}
        className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 rounded-xl hover:scale-105 transition"
      >
        Analyze Deal
      </button>

      <div className="mt-6 bg-white/10 p-6 rounded-xl whitespace-pre-wrap">
        {loading ? "🔄 Analyzing..." : result}
      </div>
    </div>
  );
}