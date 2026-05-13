const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: "gpt-image-1.5",
        prompt: "Quero um cenário futurista, estilo matrix, com fundo verde, meio cyberpunk, com luzes neon e um tema meio hacker high tech",
        size: "1024x1024"
    })
});

const data: any = await response.json();
console.log(data);
const base64 = data.data[0].b64_json;
await Bun.write("matrix.png", Buffer.from(base64, "base64"));