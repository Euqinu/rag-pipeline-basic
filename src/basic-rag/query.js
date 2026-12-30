import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbedding.js"
import { generateResponse } from "./generateResponse.js";
import { retrieveChunks } from "./retrieveChunks.js";

const query="When was Sam Altman born and also where was he born?"

const [embedding]=await createEmbeddings([query]);

const relevantChunks=await retrieveChunks(embedding);

const context=buildContext(relevantChunks);
// console.log(context)

const response = await generateResponse(query,context)

console.log(response);