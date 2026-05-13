const imageBuffer = await Bun.file("rodrigo_branas.jpg").arrayBuffer();
const form = new FormData();
form.append("model", "gpt-image-1.5");
form.append("image", new Blob([imageBuffer], { type: "image/jpeg" }), "rodrigo_branas.jpg");
form.append("prompt", "Coloque óculos escuros estilo Matrix na pessoa da foto e troque o fundo por uma praia tropical paradisíaca com mar azul cristalino");
form.append("size", "1024x1024");

const response = await fetch("https://api.openai.com/v1/images/edits", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
  },
  body: form,
});

const data: any = await response.json();
const base64 = data.data[0].b64_json;
await Bun.write("rodrigo_branas_edit.png", Buffer.from(base64, "base64"));
