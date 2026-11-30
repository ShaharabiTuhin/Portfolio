import { NextResponse } from "next/server";
import {
  achievements,
  certifications,
  coreCompetencies,
  education,
  experience,
  leadership,
  moreProjects,
  profile,
  projects,
  publications,
  references,
  skillGroups,
} from "@/lib/data";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "model";
  text: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isChatMessage(value: unknown): value is ChatMessage {
  return (
    isRecord(value) &&
    (value.role === "user" || value.role === "model") &&
    typeof value.text === "string" &&
    value.text.trim().length > 0 &&
    value.text.length <= 2000
  );
}

const portfolioContext = JSON.stringify({
  profile,
  education,
  publications,
  projects,
  additionalProjects: moreProjects,
  skillGroups,
  coreCompetencies,
  experience,
  leadership,
  certifications,
  achievements,
  references,
});

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Chat is not configured yet." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (
    !isRecord(body) ||
    !Array.isArray(body.messages) ||
    body.messages.length === 0 ||
    body.messages.length > 12
  ) {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  const messages = body.messages.filter(isChatMessage);
  if (messages.length !== body.messages.length || messages.reduce((total, message) => total + message.text.length, 0) > 8000) {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  const contents = messages.map(({ role, text }) => ({
    role,
    parts: [{ text }],
  }));
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  let response: Response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{
              text: `You are a helpful, friendly assistant for Gazi Shaharabi Anwar Tuhin's portfolio. Answer questions about him using the complete verified public profile and portfolio data below. Use all relevant details to answer naturally, including education, research, publications, projects, technical skills, experience, leadership, awards, certifications, and public contact links. If a question asks for a detail not present in the data, be clear that it is not listed and do not guess or invent personal facts. For private or sensitive details that are not published, politely decline and offer the public contact information when appropriate. Verified portfolio data: ${portfolioContext}`,
            }],
          },
          contents,
          generationConfig: { maxOutputTokens: 500, temperature: 0.5 },
        }),
        signal: AbortSignal.timeout(20000),
      },
    );
  } catch (error) {
    console.error("Gemini request failed", error);
    return NextResponse.json({ error: "The assistant is temporarily unavailable. Please try again." }, { status: 502 });
  }

  if (!response.ok) {
    console.error("Gemini returned an error", response.status);
    return NextResponse.json({ error: "The assistant is temporarily unavailable. Please try again." }, { status: 502 });
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    console.error("Gemini returned an invalid response body");
    return NextResponse.json({ error: "The assistant returned an invalid response. Please try again." }, { status: 502 });
  }

  if (!isRecord(result) || !Array.isArray(result.candidates)) {
    console.error("Gemini response did not contain candidates");
    return NextResponse.json({ error: "The assistant returned an invalid response. Please try again." }, { status: 502 });
  }

  const firstCandidate = result.candidates[0];
  if (!isRecord(firstCandidate) || !isRecord(firstCandidate.content) || !Array.isArray(firstCandidate.content.parts)) {
    return NextResponse.json({ error: "The assistant returned an empty reply. Please try again." }, { status: 502 });
  }

  const reply = firstCandidate.content.parts
    .map((part) => isRecord(part) && typeof part.text === "string" ? part.text : "")
    .join("")
    .trim();

  if (!reply) {
    return NextResponse.json({ error: "The assistant returned an empty reply. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ reply });
}
