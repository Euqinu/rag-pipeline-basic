import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbedding.js";
import { storeEmbeddings } from "./storeEmbeddings.js";


await indexDocuments("./src/docs/dario.txt")
await indexDocuments("./src/docs/musk.txt")
await indexDocuments("./src/docs/sam.txt")



async function indexDocuments(filePath) {
    const data = await loadDocument(filePath);

    const chunks = chunkDocument(data);

    const embedding = await createEmbeddings(chunks);

    await storeEmbeddings(filePath, chunks, embedding)
}



// console.log(embedding)