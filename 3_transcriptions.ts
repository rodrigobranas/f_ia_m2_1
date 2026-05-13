const audioBuffer = await Bun.file("file.mp3").arrayBuffer();
const form = new FormData();
form.append("model", "whisper-1");
form.append("file", new Blob([audioBuffer], { type: "audio/mpeg" }), "file.mp3");

const response = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: form
});

const data: any = await response.json();
console.log(data);
console.log(data.text);
