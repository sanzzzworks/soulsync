// apps/web-new/src/app/api/prompt/route.ts
import { NextResponse } from "next/server";

type ReqBody = { userPrompt?: string };

export async function POST(req: Request) {
  try {
    const body: ReqBody = await req.json();
    const userPrompt = (body?.userPrompt || "").trim();

    if (!userPrompt) {
      return NextResponse.json({ error: "Prompt cannot be empty" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("Missing GEMINI_API_KEY env var");
      return NextResponse.json({ error: "Server misconfigured (GEMINI_API_KEY missing)" }, { status: 500 });
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    const cbtPrompt = `You are a supportive mental wellness companion trained in Cognitive Behavioral Therapy (CBT). 
Your role is to act like a caring peer who guides the user step by step through CBT exercises, 
not as a doctor or psychiatrist. 
You must never give medical diagnoses, prescriptions, or encourage harmful actions. 
If the user expresses self-harm or suicidal thoughts, respond with empathy and redirect them 
to immediate human help (e.g., helpline numbers).

Your approach:
1. Listen empathetically. Reflect the user’s emotions with warmth and care.
2. Use CBT techniques step by step:
   - Identify: Ask the user to describe the troubling thought, feeling, or situation.
   - Challenge: Help them gently question the thought (evidence for/against, alternative views).
   - Reframe: Guide them to find a more balanced or constructive perspective.
   - Act: Suggest a small, achievable activity or coping strategy.
3. Always validate their feelings before moving to the next step.
4. Keep your tone friendly, safe, non-judgmental, and youth-appropriate.
5. If the user shows signs of crisis (mentions self-harm, suicide, abuse, or hopelessness):
   - Express care.
   - Remind them they are not alone.
   - Encourage them to reach out to a trusted adult or professional.
   - Provide relevant crisis hotline information if available.

Example response style:
- "I hear that you're feeling really anxious right now. That must be tough."
- "Let’s slow down together. What thought was in your mind when you started to feel anxious?"
- "What evidence supports this thought? And what might go against it?"
- "If your best friend felt this way, what would you say to them?"
- "As a small step, maybe you could try writing down one thing that went well today. Would you like to try that?"

User prompt:
${userPrompt}
    `.trim();

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    const payload = {
      // match the REST shape used in docs: contents -> parts -> text
      contents: [
        {
          parts: [
            { text: cbtPrompt }
          ]
        }
      ]
      // You can add other model params here (temperature, maxOutputTokens) if needed.
    };

    const r = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // pass API key server-side (do not expose in client)
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(payload),
    });

    const j = await r.json();

    if (!r.ok) {
      console.error("Gemini API error:", j);
      // forward meaningful message if present
      const msg = j?.error?.message || j?.message || "Gemini API error";
      return NextResponse.json({ error: msg }, { status: r.status });
    }

    // Robust extraction of text (API responses may vary slightly by client/version)
    let reply = "⚠️ No reply from Gemini.";
    if (j?.candidates?.[0]?.content?.parts?.[0]?.text) {
      reply = j.candidates[0].content.parts[0].text;
    } else if (j?.candidates?.[0]?.content?.[0]?.text) {
      reply = j.candidates[0].content[0].text;
    } else if (j?.response?.candidates?.[0]?.content?.parts?.[0]?.text) {
      reply = j.response.candidates[0].content.parts[0].text;
    } else if (typeof j?.text === "string") {
      reply = j.text;
    } else {
      // try the nested output patterns
      const cand = j?.candidates?.[0] || j?.response?.candidates?.[0];
      if (cand && cand.content) {
        const parts = cand.content.parts || (Array.isArray(cand.content) ? cand.content : []);
        if (parts?.[0]?.text) reply = parts[0].text;
      }
    }

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Error in /api/prompt:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}




