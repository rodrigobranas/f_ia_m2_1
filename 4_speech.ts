const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: "tts-1",
        voice: "onyx",
        input: "Pessoal, no dia 30/05/2026, sábado, teremos a imersão avançada em inteligência artificial em SP, não perca!"
    })
});

const audioBuffer = await response.arrayBuffer();
await Bun.write("speech.mp3", audioBuffer);
