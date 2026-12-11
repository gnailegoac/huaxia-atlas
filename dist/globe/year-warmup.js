// This file and the complete warmup plan are downloaded after the first map.
window.startAtlasYearWarmup = function(plan){
  const online=window.ATLAS_ONLINE;
  let queue=plan, index=0, retry=[], backoff=5000;
  online.nextWarmGroup=async()=>{
    while(index<queue.length){
      const item=queue[index++], [file,provides]=item;
      if(provides.length ? provides.every(online.hasFile) : online.hasFile(file))continue;
      try{
        await online.warmGroup(file,provides);
      }catch{
        // Other batches are independently usable, so they needn't wait for a retry.
        retry.push(item);
      }
      return 350;
    }
    if(!retry.length)return null;
    queue=retry;retry=[];index=0;
    const wait=backoff;
    backoff=Math.min(300000,backoff*2);
    return wait;
  };
};
