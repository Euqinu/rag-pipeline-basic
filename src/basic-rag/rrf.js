export function rrf(resultList,k=3){
    const c=60;
    const fusedMap=new Map();
    for(const results of resultList){
        let rank=0;
        for(const {payload} of results){
        const key=payload.filePath+"#"+payload.paragraphIndex;
        rank+=1;
        if(!fusedMap.has(key)){
            fusedMap.set(key,{payload,score:0})
        }
        fusedMap.get(key).score+=1/(c+rank);
        }
    }
    return [...fusedMap.values()].sort((a,b)=>b.score-a.score).slice(0,k);
}