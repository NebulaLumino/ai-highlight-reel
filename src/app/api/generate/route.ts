import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { gameEvent, keyPlays, athletes, broadcastStyle, duration, tone, additionalNotes } =
    await req.json();

  const prompt = `You are an elite sports broadcaster, commentator, and content producer. Generate a comprehensive highlight reel description and broadcast package based on:

- **Game / Event:** ${gameEvent || "Lakers vs Celtics - NBA Finals Game 7"}
- **Key Plays / Moments:** ${keyPlays || "Clutch 3-pointer at buzzer, overtime thriller, career-high 45 points"}
- **Athletes Involved:** ${athletes || "LeBron James, Jayson Tatum, Anthony Davis"}
- **Broadcast Style:** ${broadcastStyle || "ESPN / ABC National Broadcast"}
- **Duration:** ${duration || "3-minute highlight reel"}
- **Tone:** ${tone || "High energy, dramatic, premium production"}
- **Additional Notes:** ${additionalNotes || "N/A"}

Generate a complete broadcast package including:

## Highlight Reel Narration Script
A word-for-word play-by-play / color commentary script for the entire highlight reel:
- Opening tease / hook (15-30 seconds)
- Act-by-act narration synced to the plays
- Closing segment and sign-off
- Use broadcast-appropriate language and pacing

## Commentator Talking Points
Key analytical points for the commentators to hit during the reel:
- Historical context for the moment
- Technical breakdown of key plays
- Player-specific analysis (strengths, decision-making)
- What this means for the season/legacy

## Replay Cues
Specific moments to replay, slow-motion, or freeze-frame with notes:
- "REPLAY: Slow-mo of the release point on the game-winner"
- "FREEZE FRAME: Defender's feet at the moment of release"
- Camera angle suggestions

## Soundbite Suggestions
Quotes from players/coaches that would complement the reel:
- In-game reactions
- Post-game interview clips
- Historical quotes that tie into the moment

## Production Notes
- Suggested music bed / sound effects
- Graphic overlay text (stats, records broken)
- Lower-third design notes

## Opening Hook
A compelling 10-15 second cold open script to grab viewers before the reel starts.

## Closing Segment
A 20-30 second closing that wraps the narrative and teases what's next.

Format everything clearly with sections labeled by broadcast production convention. Use production emojis (🎙️📺🏀⚽🎬).`;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    return NextResponse.json({ error: err }, { status: 500 });
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || "No response generated.";
  return NextResponse.json({ result: text });
}
