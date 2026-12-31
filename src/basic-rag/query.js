import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbedding.js"
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { rrf } from "./rrf.js";


const query="Who studied Bryanston High School"

const [embedding]=await createEmbeddings([query]);

const vectorChunks=await retrieveChunks(embedding);  // Dense retrieval

const bm25Chunks=await retrieveBM25(query);

const relevantChunks=rrf([vectorChunks,bm25Chunks],3)

const context=buildContext(relevantChunks);
// console.log(context)

const response = await generateResponse(query,context)

console.log(response);