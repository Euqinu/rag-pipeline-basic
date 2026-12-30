import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export async function generateResponse(query, context) {
    const response = await openai.responses.create({
        model: "gpt-6-luna",
        instructions:
            `You are a helpful AI assistant that answers questions using given context. Dont answer if the info is not provided in context.Please give source of info as well`,
        input: `Question: ${query} Context: ${context}`,
    });
    return response.output_text;
}