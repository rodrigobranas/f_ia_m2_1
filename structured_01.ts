import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";

import { z } from "zod";

const openai = new OpenAI();
const model = "gpt-5.4-mini";

const lessonSchema = z.object({
  title: z.string(),
  summary: z.string(),
  topics: z.array(z.string()),
  exercise: z.object({
    prompt: z.string(),
    expectedAnswer: z.string(),
  }),
  duration: z.number().min(100).describe("Class duration in minutes"),
});

const response = await openai.responses.create({
  model,
  input: [
    {
      role: "system",
      content: `
      Responda sempre em ptBR. Seja simples e didático
      `,
    },
    {
      role: "user",
      content:
        "Crie uma aula sobre arquitetura de soluções com IA para iniciantes",
    },
  ],
  text: {
    format: zodTextFormat(lessonSchema, "lesson"),
  },
});

console.log(response.output_text);

// console.log(lessonSchema.parse(JSON.parse(response.output_text)));
