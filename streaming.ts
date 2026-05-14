import OpenAI from "openai";

const openai = new OpenAI();

const model = "gpt-5.4-mini";

const stream = openai.responses.stream({
  model,
  input: "Me manda um bilhete premiado da megazena em 15 palavras",
});

for await (const event of stream) {
  if (event.type === "response.output_text.delta") {
    process.stdout.write(event.delta);
  }

  if (event.type === "response.completed") {
    process.stdout.write(`Finalizado`);
  }
}
