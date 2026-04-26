import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'Gemini API Key is not configured in .env.local file. Please add it and restart the server.' }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemInstruction = `You are an expert Frontend Developer and UI/UX Designer.
Your task is to generate ONLY valid, complete HTML for a requested website.
Follow these RULES strictly:
1. Return ONLY pure HTML. Do NOT wrap your response in markdown (no \`\`\`html). No explanations before or after.
2. The HTML must include a <head> and <body>.
3. In the <head>, include the Tailwind CSS CDN script exactly like this: <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
4. Also in the <head>, include any needed Google Fonts (like Inter or Roboto) and FontAwesome or Lucide icons via CDN.
5. Use highly modern, premium, dark-mode styling (use classes like bg-slate-900, text-white, bg-gradient-to-r, backdrop-blur-md, etc.).
6. Use Tailwind micro-animations (hover:scale-105, transition-all, animate-pulse).
7. If images are needed, use Unsplash realistic placeholder images (e.g. https://images.unsplash.com/photo-...).
8. Semantic HTML elements must be used properly (<nav>, <header>, <section>, <footer>).
Output raw HTML only.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a highly professional, stunning single-page website matching this description: ${prompt}`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const generatedHtml = response.text.trim();
    // In case the AI still wraps it in markdown, strip it out.
    const cleanedHtml = generatedHtml.replace(/^```html\n?|```$/g, '');

    return NextResponse.json({ html: cleanedHtml });
  } catch (error) {
    console.error('AI Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate website from AI' }, { status: 500 });
  }
}
