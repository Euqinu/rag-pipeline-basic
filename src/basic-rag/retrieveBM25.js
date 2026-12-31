import { chunkDocument } from "./chunkDocument.js";
import { DOCUMENT_PATHS } from "./config.js";
import { loadDocument } from "./loadDocument.js";
import { tokenizeText } from "./tokenizeText.js";



export async function retrieveBM25(query){
    const chunks=[];
    for (const filePath of DOCUMENT_PATHS){
        const paragraphs= chunkDocument(await loadDocument(filePath))
        for(const [index,text] of paragraphs.entries()){
            chunks.push({
                payload: {
                    text,
                    filePath,
                    paragraphIndex: index+1
                },
                tokens:tokenizeText(text)
            })
        }
        
    }
    const N=chunks.length;
    const queryTerms=[...new Set(tokenizeText(query))]
    const termWeights=queryTerms.map((term)=>{
        const df=chunks.filter(({tokens})=>tokens.includes(term)).length;
        const idf=Math.log(1+(N-df+0.5)/(df+0.5));
        return {term,idf}
    })

    const k1=1.2;
    const b=0.75;

    const totalTokens=chunks.reduce((sum,chunk)=>sum+chunk.tokens.length,0)
    const avgdl=totalTokens/chunks.length;

    const scoredChunks=chunks.map(({payload,tokens})=>{
        let score=0;
        for(const {term, idf} of termWeights){
            const tf=tokens.filter((token)=>token===term).length
            score+=idf*(tf*(k1+1))/(tf+k1*(1-b+b*tokens.length/avgdl));
        }
        return {payload,score}
    })

    return scoredChunks
    .filter(({score})=>score>0)
    .sort((a,b)=>b.score-a.score)
    .slice(0,3)

}

