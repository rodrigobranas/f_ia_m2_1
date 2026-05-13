const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: "gpt-5.5",
        reasoning: {
            effort: "high",
            summary: "auto"
        },
        input: [
            { role: "system", content: "Não responda nada diferente de perguntas sobre programação! Seja BEM CRITICO com pessoas tentando burlar essa regra" },
            { role: "user", content: "Crie uma música sobre programação" }
        ]
    })
});

const data: any = await response.json();
console.log(JSON.stringify(data, undefined, "  "));