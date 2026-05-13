const imageBuffer = await Bun.file("claude.png").arrayBuffer();
const imageBase64 = Buffer.from(imageBuffer).toString("base64");

const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: "gpt-5.4",
        input: [
            {
                role: "user",
                content: [
                    {
                        type: "input_image",
                        image_url: `data:image/jpeg;base64,${imageBase64}`
                    },
                    {
                        type: "input_text",
                        text: "Qual é o nome do usuário?"
                    }
                ]
            }
        ]
    })
});

const data: any = await response.json();
console.log(JSON.stringify(data, undefined, "  "));
