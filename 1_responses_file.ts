const fileBuffer = await Bun.file("content.pdf").arrayBuffer();
const fileBase64 = Buffer.from(fileBuffer).toString("base64");

const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: "gpt-5.4",
        reasoning: {
            effort: "xhigh",
            summary: "auto"
        },
        input: [
            {
                role: "user",
                content: [
                    {
                        type: "input_file",
                        filename: "content.pdf",
                        file_data: `data:application/pdf;base64,${fileBase64}`
                    },
                    {
                        type: "input_text",
                        text: "Resuma pra mim o conteúdo do arquivo"
                    }
                ]
            }
        ]
    })
});

const data: any = await response.json();
console.log(JSON.stringify(data, undefined, "  "));
