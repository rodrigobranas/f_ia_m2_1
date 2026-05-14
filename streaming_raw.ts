const encoder = new TextEncoder();
const decoder = new TextDecoder();

const chunks = [
  "Streaming ",
  "significa ",
  "receber ",
  "dados ",
  "aos poucos.\n",
  "alo",
  "branas",
];

const stream = new ReadableStream<Uint8Array>({
  async start(controller) {
    for (const chunk of chunks) {
      await wait(400);
      controller.enqueue(encoder.encode(chunk));
    }
    controller.close();
  },
});

const response = new Response(stream);
if (!response.body) {
  throw new Error("Response sem body");
}

const reader = response.body?.getReader();

while (true) {
  const { done, value } = await reader.read();
  if (done) {
    break;
  }

  process.stdout.write(decoder.decode(value, { stream: true }));
}

console.log("finish");

function wait(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}
