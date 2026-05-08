import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: Request) {

  const body = await req.json();

  const resumeText = body.resumeText;

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
Analyze this resume.

Give:
1. ATS score out of 100
2. Strengths
3. Weaknesses
4. Missing skills
5. Suggested improvements

Resume:
${resumeText}
`;

  const result = await model.generateContent(prompt);

  const response = result.response.text();

  return Response.json({
    result: response,
  });
}