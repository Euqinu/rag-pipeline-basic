import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import {randomUUID} from "node:crypto";

const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const COLLECTION_NAME="people";

async function ensureCollection(){
    const {exists}=await qdrant.collectionExists(COLLECTION_NAME);
    if(exists) return;

    await qdrant.createCollection(COLLECTION_NAME,{
        vectors:{size:1536,distance:"Cosine"}
    });
    console.log(`Created collection "${COLLECTION_NAME}"`);
}

export async function storeEmbeddings(filePath,chunks,embeddings){
    await ensureCollection();

    const points=chunks.map((chunk,index)=>{
        return({
            id:randomUUID(),
            vector:embeddings[index],
            payload:{text:chunk,filePath:filePath,paragraphIndex:index+1}
        })
    })
    console.log(`Storing ${points.length} embeddings in Qdrant`);
    await qdrant.upsert(COLLECTION_NAME,{points})
}