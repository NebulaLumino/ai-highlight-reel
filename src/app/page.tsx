"use client";

import { useState } from "react";

export default function HighlightReelPage() {
  const [form, setForm] = useState({
    gameEvent: "Lakers vs Celtics - NBA Finals Game 7",
    keyPlays: "",
    athletes: "",
    broadcastStyle: "ESPN / ABC National Broadcast",
    duration: "3-minute highlight reel",
    tone: "High energy, dramatic, premium production",
    additionalNotes: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-cyan-400 text-sm font-medium">🎙️📺 AI x Sports & Fitness</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="text-white">Sports Highlight Reel &amp; </span>
            <span className="text-cyan-400">Broadcast Generator</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate a complete broadcast package — narration script, commentator talking points, replay cues, and soundbites.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8 mb-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Game / Event</label>
              <input name="gameEvent" value={form.gameEvent} onChange={handleChange}
                placeholder="e.g. Super Bowl LVIII, World Series Game 7..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Broadcast Style</label>
              <select name="broadcastStyle" value={form.broadcastStyle} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors">
                <option>ESPN / ABC National Broadcast</option>
                <option>Fox Sports</option>
                <option>NBC Sports</option>
                <option>TNT / Inside the NBA</option>
                <option>BBC Sport</option>
                <option>Local / Regional Sports Network</option>
                <option>Streaming (Netflix/Apple TV+)</option>
                <option>Social Media Highlight (TikTok/Reels/Shorts)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Reel Duration</label>
              <select name="duration" value={form.duration} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors">
                <option>30-second highlight clip</option>
                <option>1-minute highlight reel</option>
                <option>3-minute highlight reel</option>
                <option>5-minute extended highlight reel</option>
                <option>10+ minute documentary-style package</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Tone</label>
              <select name="tone" value={form.tone} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors">
                <option>High energy, dramatic, premium production</option>
                <option>Calm, analytical, documentary style</option>
                <option>Playful, meme-culture, social media vibe</option>
                <option>Epic, cinematic, legacy-cementing</option>
                <option>Raw, gritty, underdog story</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Key Plays / Moments</label>
            <textarea name="keyPlays" value={form.keyPlays} onChange={handleChange} rows={3}
              placeholder="e.g. Overtime buzzer-beater, go-ahead 3-pointer, 40-yard TD run..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Athletes Involved</label>
            <input name="athletes" value={form.athletes} onChange={handleChange}
              placeholder="e.g. Patrick Mahomes, Travis Kelce, Chris Jones..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Additional Notes</label>
            <textarea name="additionalNotes" value={form.additionalNotes} onChange={handleChange} rows={3}
              placeholder="Specific camera angles you want, stats to highlight, historical context..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
          </div>

          <button type="submit" disabled={loading}
            className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 ${loading ? "bg-cyan-800/50 cursor-not-allowed" : "bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"}`}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating broadcast package...
              </span>
            ) : "🎙️ Generate Broadcast Package"}
          </button>

          {error && (
            <div className="bg-red-900/30 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
          )}
        </form>

        {result && (
          <div className="bg-gray-900/80 border border-cyan-500/30 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-300 text-sm font-medium">Your Highlight Reel Broadcast Package</span>
            </div>
            <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed font-sans">{result}</pre>
          </div>
        )}

        <div className="text-center mt-8 text-gray-600 text-xs">
          Powered by DeepSeek AI · For entertainment and content production purposes
        </div>
      </div>
    </main>
  );
}
